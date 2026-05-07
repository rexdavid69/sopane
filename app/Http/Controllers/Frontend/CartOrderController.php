<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CartOrderController extends Controller
{
    protected function cartItems(Request $request)
    {
        return Cart::query()
            ->when($request->user(),
                fn ($q) => $q->where('user_id', $request->user()->id),
                fn ($q) => $q->where('session_id', $request->session()->getId())
            )
            ->with('product')
            ->get();
    }

    public function store(Request $request)
    {
        $cartItems = $this->cartItems($request);

        if ($cartItems->isEmpty()) {
            return back()->with('error', 'Cart is empty.');
        }

        // 🚫 BLOCK RFQ ITEMS
        if ($cartItems->contains(fn ($i) => is_null($i->product->price))) {
            return back()->with('error', 'Remove unpriced items before ordering.');
        }

        DB::beginTransaction();

        try {

            $total = $cartItems->sum(
                fn ($i) => $i->product->price * $i->quantity
            );

            // 🟢 CREATE ORDER
            $order = Order::create([
                'user_id' => $request->user()?->id,
                'session_id' => $request->user()
                    ? null
                    : $request->session()->getId(),

                'total' => $total,
                'status' => 'pending',
                'payment_status' => 'pending',
            ]);

            // 🟢 ORDER ITEMS
            foreach ($cartItems as $item) {
                $order->items()->create([
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                    'price' => $item->product->price,
                    'total' => $item->product->price * $item->quantity,
                ]);
            }

            // 🟢 SAFE CART CLEAR
            Cart::query()
                ->when($request->user(),
                    fn ($q) => $q->where('user_id', $request->user()->id),
                    fn ($q) => $q->where('session_id', $request->session()->getId())
                )
                ->delete();

            DB::commit();

            // 🔥 ROUTE TO ORDER PAGE (NO MORE CHECKOUT PAGE)
            return redirect("/dashboard/orders/{$order->id}")
                ->with('success', 'Order created successfully.');

        } catch (\Throwable $e) {
            DB::rollBack();

            return back()->with('error', 'Order failed. Please try again.');
        }
    }
}