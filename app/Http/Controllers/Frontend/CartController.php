<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Database\Eloquent\Builder;

class CartController extends Controller
{
    protected function cartOwnerQuery(Request $request): Builder
    {
        $query = Cart::query();

        if ($request->user()) {
            return $query->where('user_id', $request->user()->id);
        }

        return $query->where('session_id', $request->session()->getId());
    }

    protected function cartOwnerAttributes(Request $request): array
    {
        if ($request->user()) {
            return [
                'user_id' => $request->user()->id,
                'session_id' => null,
            ];
        }

        return [
            'user_id' => null,
            'session_id' => $request->session()->getId(),
        ];
    }

   public function store(Request $request): RedirectResponse
{
    $validated = $request->validate([
        'product_id' => ['required', 'integer', 'exists:products,id'],
        'quantity' => ['nullable', 'integer', 'min:1'],
    ]);

    $product = Product::findOrFail($validated['product_id']);
    $quantity = $validated['quantity'] ?? 1;

    $owner = $this->cartOwnerAttributes($request);

    $cartItem = Cart::query()->firstOrNew([
        ...$owner,
        'product_id' => $product->id,
    ]);

    $cartItem->quantity = ($cartItem->exists ? $cartItem->quantity : 0) + $quantity;
    $cartItem->save();

    return back()->with('success', 'Added to cart!');
}

    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $cartItem = $this->cartOwnerQuery($request)
            ->where('product_id', $product->id)
            ->first();

        if (! $cartItem) {
            return back()->with('error', 'Cart item not found.');
        }

        $cartItem->update([
            'quantity' => $validated['quantity'],
        ]);

        return back()->with('success', 'Cart updated.');
    }

    public function destroy(Request $request, Product $product): RedirectResponse
    {
        $this->cartOwnerQuery($request)
            ->where('product_id', $product->id)
            ->delete();

        return back()->with('success', 'Item removed from cart.');
    }

    public function clear(Request $request): RedirectResponse
    {
        $this->cartOwnerQuery($request)->delete();

        return back()->with('success', 'Cart cleared.');
    }
}
