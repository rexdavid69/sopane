<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Database\Eloquent\Builder;
use Inertia\Inertia;

class CartController extends Controller
{
    protected function cartOwnerQuery(Request $request): Builder
    {
        return Cart::query()
            ->when($request->user(),
                fn ($q) => $q->where('user_id', $request->user()->id),
                fn ($q) => $q->where('session_id', $request->session()->getId())
            );
    }

    protected function cartOwnerAttributes(Request $request): array
    {
        return $request->user()
            ? ['user_id' => $request->user()->id, 'session_id' => null]
            : ['user_id' => null, 'session_id' => $request->session()->getId()];
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'product_id' => ['required', 'exists:products,id'],
            'quantity' => ['nullable', 'integer', 'min:1'],
        ]);

        $product = Product::findOrFail($validated['product_id']);
        $quantity = $validated['quantity'] ?? 1;

        $owner = $this->cartOwnerAttributes($request);

        $existing = $this->cartOwnerQuery($request)->with('product')->get();

        $hasPriced = $existing->contains(fn ($i) => $i->product && $i->product->price !== null);
        $hasUnpriced = $existing->contains(fn ($i) => $i->product && $i->product->price === null);

        // BLOCK MIXING
        if ($hasPriced && is_null($product->price)) {
            return back()->with('error', 'Clear cart or complete order before adding RFQ items.');
        }

        if ($hasUnpriced && !is_null($product->price)) {
            return back()->with('error', 'Cart contains RFQ items. Submit quote first.');
        }

        $cartItem = Cart::firstOrNew([
            ...$owner,
            'product_id' => $product->id,
        ]);

        $cartItem->quantity = ($cartItem->exists ? $cartItem->quantity : 0) + $quantity;
        $cartItem->save();

        return back()->with('success', 'Added to cart');
    }

    public function index(Request $request)
    {
        $items = $this->cartOwnerQuery($request)
            ->with('product')
            ->get()
            ->filter(fn ($i) => $i->product !== null)
            ->values();

        $hasUnpriced = $items->contains(fn ($i) => is_null($i->product->price));
        $hasOnlyPriced = $items->isNotEmpty() && $items->every(fn ($i) => !is_null($i->product->price));

        $total = $items->sum(fn ($i) => ($i->product->price ?? 0) * $i->quantity);

        return Inertia::render('frontend/cart', [
            'cart' => [
                'items' => $items,
                'count' => $items->sum('quantity'),
                'total' => $total,
                'hasUnpricedItems' => $hasUnpriced,
                'hasOnlyPricedItems' => $hasOnlyPriced,
                'canCheckout' => $hasOnlyPriced,
            ],
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $request->validate(['quantity' => ['required', 'min:1']]);

        $item = $this->cartOwnerQuery($request)
            ->where('product_id', $product->id)
            ->first();

        if (!$item) return back();

        $item->update(['quantity' => $request->quantity]);

        return back();
    }

    public function destroy(Request $request, Product $product)
    {
        $this->cartOwnerQuery($request)
            ->where('product_id', $product->id)
            ->delete();

        return back();
    }

    public function clear(Request $request)
    {
        $this->cartOwnerQuery($request)->delete();
        return back();
    }
}