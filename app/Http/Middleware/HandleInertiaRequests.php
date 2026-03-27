<?php

namespace App\Http\Middleware;

use App\Models\Cart;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();

        $cartQuery = Cart::query()
            ->with(['product.manufacturer']);

        if ($user) {
            $cartQuery->where('user_id', $user->id);
        } else {
            $cartQuery->where('session_id', $request->session()->getId());
        }

        $cartItems = $cartQuery
            ->get()
            ->map(function (Cart $cartItem) {
                $product = $cartItem->product;

                return [
                    'id' => $product?->id,
                    'name' => $product?->name,
                    'price' => $product?->price !== null ? (float) $product->price : null,
                    'image' => $product?->image,
                    'quantity' => (int) $cartItem->quantity,
                    'sku' => $product?->sku ?? null,
                    'manufacturer' => $product?->manufacturer?->name,
                ];
            })
            ->filter(fn ($item) => ! is_null($item['id']))
            ->values()
            ->all();

        $cartCount = collect($cartItems)->sum('quantity');
        $cartTotal = collect($cartItems)->sum(function (array $item) {
            return ($item['price'] ?? 0) * $item['quantity'];
        });
        $hasUnpricedItems = collect($cartItems)->contains(
            fn ($item) => is_null($item['price'])
        );
        $hasOnlyPricedItems = count($cartItems) > 0 && ! $hasUnpricedItems;

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $user,
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state')
                || $request->cookie('sidebar_state') === 'true',
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'cart' => [
                'items' => $cartItems,
                'count' => $cartCount,
                'total' => (float) $cartTotal,
                'hasUnpricedItems' => $hasUnpricedItems,
                'hasOnlyPricedItems' => $hasOnlyPricedItems,
                'canCheckout' => count($cartItems) > 0 && $hasOnlyPricedItems,
            ],
        ];
    }
}
