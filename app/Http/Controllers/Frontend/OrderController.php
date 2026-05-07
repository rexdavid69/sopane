<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Auth;

class OrderController extends Controller
{
    public function index(Request $request): Response
    {
        $orders = Order::query()
            ->with(['items.product', 'quoteRequest'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get()
            ->map(function ($order) {

                return [
                    'id'             => $order->id,
                    'reference'      => 'ORD-' . str_pad($order->id, 5, '0', STR_PAD_LEFT),
                    'title'          => 'Order #' . str_pad($order->id, 5, '0', STR_PAD_LEFT),
                    'date'           => $order->created_at->format('M d, Y'),
                    'amount'         => (float) $order->total,
                    'status'         => $order->status,
                    'items_count'    => $order->items->count(),
                    'payment_status' => $order->payment_status,
                ];
            });

        return Inertia::render('frontend/dashboard/orders/index', [
            'orders' => $orders
        ]);
    }

    public function show(Request $request, Order $order): Response
{
    abort_unless($order->user_id === $request->user()->id, 403);

    $order->load(['items.product', 'quoteRequest']);

    return Inertia::render('frontend/dashboard/orders/show', [
        'order' => [
            'id'             => $order->id,
            'reference'      => 'ORD-' . str_pad($order->id, 5, '0', STR_PAD_LEFT),
            'status'         => $order->status,
            'payment_status' => $order->payment_status,
            'total'          => (float) $order->total,
            'created_at'     => $order->created_at?->toDateTimeString(),

            'items' => $order->items->map(function ($item) {
                return [
                    'id' => $item->id,

                    // ALWAYS SAFE PRODUCT NAME (fallback chain)
                    'product_name' =>
                        $item->product?->name
                        ?? $item->product_name_snapshot
                        ?? 'Product',

                    'quantity' => (int) $item->quantity,

                    // SAFE NUMBERS ONLY
                    'price' => (float) ($item->price ?? $item->unit_price_snapshot ?? 0),

                    'subtotal' => (float) ($item->subtotal ?? $item->line_total_snapshot ?? 0),
                ];
            }),
        ]
    ]);
}

    public function downloadInvoice($id)
    {
        $order = Order::with(['items', 'user'])->findOrFail($id);

        // security check
        if (Auth::id() !== $order->user_id && !optional(Auth::user())->is_admin) {
            abort(403, 'Unauthorized access to invoice.');
        }

        $invoiceNumber = 'INV-' . str_pad($order->id, 5, '0', STR_PAD_LEFT);

        $pdf = Pdf::loadView('pdf.invoice', [
            'order' => $order,
            'invoiceNumber' => $invoiceNumber,
        ])->setPaper('a4');

        $fileName = 'invoice-' . $invoiceNumber . '.pdf';

        return $pdf->download($fileName);
    }
}