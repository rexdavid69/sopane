<?php

namespace App\Http\Middleware;

use App\Models\Cart;
use App\Models\Notification;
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

        $notifications = [];
        $unreadNotificationCount = 0;

        if ($user) {
            $notifications = $user->notifications()
                ->latest()
                ->take(10)
                ->get()
                ->map(function (Notification $notification) {
                    return [
                        'id' => $notification->id,
                        'type' => $notification->type,
                        'title' => $notification->title,
                        'message' => $notification->message,
                        'action_url' => $notification->action_url,
                        'level' => $notification->level,
                        'data' => $notification->data,
                        'read_at' => $notification->read_at?->toDateTimeString(),
                        'created_at' => $notification->created_at?->toDateTimeString(),
                    ];
                })
                ->values()
                ->all();

            $unreadNotificationCount = $user->unreadNotifications()->count();
        }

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
            'notifications' => [
                'items' => $notifications,
                'unreadCount' => $unreadNotificationCount,
            ],
        ];
    }
}