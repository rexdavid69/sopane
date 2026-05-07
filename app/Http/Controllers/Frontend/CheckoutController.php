<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\QuoteRequest;
use App\Models\Order;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    public function show(QuoteRequest $quoteRequest)
    {
        abort_unless($quoteRequest->user_id === auth()->id(), 403);

        $quoteRequest->load('items');

        return Inertia::render('frontend/dashboard/checkout/checkout', [
            'quote' => $quoteRequest
        ]);
    }

    public function store(QuoteRequest $quoteRequest)
    {
        abort_unless($quoteRequest->user_id === auth()->id(), 403);

        $order = Order::create([
            'user_id' => auth()->id(),
            'quote_request_id' => $quoteRequest->id,
            'total' => $quoteRequest->total,
            'status' => 'pending'
        ]);

        $quoteRequest->update([
            'converted_order_id' => $order->id,
            'converted_at' => now(),
        ]);

        return redirect('/dashboard/orders')
            ->with('success', 'Order placed successfully');
    }
}
