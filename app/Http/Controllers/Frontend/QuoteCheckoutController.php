<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\QuoteRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class QuoteCheckoutController extends Controller
{
    public function show(QuoteRequest $quoteRequest)
    {
        abort_unless($quoteRequest->user_id === auth()->id(), 403);

        $quoteRequest->load('items');

        return Inertia::render('frontend/dashboard/quotes/checkout', [
            'quote' => $quoteRequest,
        ]);
    }

    public function store(Request $request, QuoteRequest $quoteRequest)
    {
        abort_unless($quoteRequest->user_id === auth()->id(), 403);

        $order = DB::transaction(function () use ($quoteRequest) {
            $order = Order::create([
                'user_id'        => auth()->id(),
                'total'          => $quoteRequest->total,
                'status'         => 'confirmed',
                'payment_status' => 'pending',
                'payment_method' => 'manual',
                'notes'          => $quoteRequest->notes,
            ]);

            foreach ($quoteRequest->items as $item) {
                $order->items()->create([
                    'product_id' => $item->product_id,
                    'quantity'   => $item->quantity,
                    'price'      => $item->admin_unit_price ?? $item->unit_price_snapshot,
                    'subtotal'   => $item->admin_line_total ?? $item->line_total_snapshot,
                ]);
            }

            $quoteRequest->update([
                'status'       => 'converted',
                'converted_at' => now(),
            ]);

            return $order;
        });

        return redirect('/dashboard/orders')
            ->with('success', 'Order created successfully.');
    }
}
