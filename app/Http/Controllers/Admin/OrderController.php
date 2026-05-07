<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::with('user')
            ->latest()
            ->get()
            ->map(function ($order) {
                return [
                    'id' => $order->id,
                    'number' => 'ORD-' . str_pad($order->id, 5, '0', STR_PAD_LEFT),
                    'customer' => $order->user->name ?? 'Guest',
                    'total' => $order->total,
                    'status' => $order->status,
                    'created_at' => $order->created_at->format('Y-m-d'),
                ];
            });

        return Inertia::render('admin/orders/index', [
            'orders' => $orders,
        ]);
    }

    public function show($id)
    {
        $order = Order::with([
            'user',
            'items.product',
            'latestPayment' // ✅ IMPORTANT FIX
        ])->findOrFail($id);

        return Inertia::render('admin/orders/show', [
            'order' => [
                'id' => $order->id,
                'number' => 'ORD-' . str_pad($order->id, 5, '0', STR_PAD_LEFT),

                // CUSTOMER INFO
                'customer' => $order->user->name ?? 'Guest',
                'email' => $order->user->email ?? '',
                'phone' => $order->user->phone ?? null,
                'address' => $order->user->address_line1 ?? null,
                'city' => $order->user->city ?? null,
                'state' => $order->user->state ?? null,
                'country' => $order->user->country ?? null,

                // ORDER INFO
                'total' => $order->total,
                'status' => $order->status,
                'created_at' => $order->created_at?->toDateTimeString(),

                // PAYMENT INFO (FIXED)
                'payment_status' => $order->payment_status,
                'payment_method' => $order->payment_method,
                'payment_proof' => $order->latestPayment?->proof, // ✅ CLEAN FIX

                // ITEMS
                'items' => $order->items->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'product_name' => $item->product->name ?? 'Product',
                        'quantity' => $item->quantity,
                        'price' => $item->price,
                        'total' => $item->subtotal,
                    ];
                }),
            ],
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:Pending,Processing,Completed,Cancelled',
        ]);

        $order = Order::findOrFail($id);
        $order->status = $request->status;
        $order->save();

        return redirect()->back()->with('success', 'Order updated');
    }
}