<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\QuoteRequest;
use App\Models\Notification;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class QuoteRequestController extends Controller
{
    public function index(Request $request): Response
    {
        $requests = QuoteRequest::query()
            ->with(['user'])
            ->withCount('items')
            ->latest()
            ->get()
            ->map(function (QuoteRequest $quoteRequest) {
                return [
                    'id' => $quoteRequest->id,
                    'reference' => $quoteRequest->reference,
                    'status' => $quoteRequest->status,
                    'full_name' => $quoteRequest->full_name,
                    'email' => $quoteRequest->email,
                    'phone' => $quoteRequest->phone,
                    'company_name' => $quoteRequest->user?->company_name,
                    'items_count' => $quoteRequest->items_count,
                    'subtotal' => $quoteRequest->subtotal !== null ? (float) $quoteRequest->subtotal : null,
                    'discount' => $quoteRequest->discount !== null ? (float) $quoteRequest->discount : null,
                    'tax' => $quoteRequest->tax !== null ? (float) $quoteRequest->tax : null,
                    'total' => $quoteRequest->total !== null ? (float) $quoteRequest->total : null,
                    'quoted_at' => optional($quoteRequest->quoted_at)?->toDateTimeString(),
                    'created_at' => optional($quoteRequest->created_at)?->toDateTimeString(),
                    'user' => $quoteRequest->user ? [
                        'id' => $quoteRequest->user->id,
                        'name' => $quoteRequest->user->name,
                        'email' => $quoteRequest->user->email,
                    ] : null,
                ];
            })
            ->values();

        return Inertia::render('admin/requests/index', [
            'requests' => $requests,
        ]);
    }

    public function show(QuoteRequest $quoteRequest): Response
    {
        $quoteRequest->load(['items.product', 'user', 'reviewer']);

        return Inertia::render('admin/requests/show', [
            'requestQuote' => [
                'id' => $quoteRequest->id,
                'reference' => $quoteRequest->reference,
                'status' => $quoteRequest->status,
                'full_name' => $quoteRequest->full_name,
                'email' => $quoteRequest->email,
                'phone' => $quoteRequest->phone,
                'address' => $quoteRequest->address,
                'city' => $quoteRequest->city,
                'state' => $quoteRequest->state,
                'country' => $quoteRequest->country,
                'notes' => $quoteRequest->notes,
                'admin_notes' => $quoteRequest->admin_notes,
                'subtotal' => $quoteRequest->subtotal !== null ? (float) $quoteRequest->subtotal : null,
                'discount' => $quoteRequest->discount !== null ? (float) $quoteRequest->discount : null,
                'tax' => $quoteRequest->tax !== null ? (float) $quoteRequest->tax : null,
                'total' => $quoteRequest->total !== null ? (float) $quoteRequest->total : null,
                'reviewed_at' => optional($quoteRequest->reviewed_at)?->toDateTimeString(),
                'quoted_at' => optional($quoteRequest->quoted_at)?->toDateTimeString(),
                'expires_at' => optional($quoteRequest->expires_at)?->toDateTimeString(),
                'created_at' => optional($quoteRequest->created_at)?->toDateTimeString(),
                'user' => $quoteRequest->user ? [
                    'id' => $quoteRequest->user->id,
                    'name' => $quoteRequest->user->name,
                    'email' => $quoteRequest->user->email,
                    'phone' => $quoteRequest->user->phone,
                    'company_name' => $quoteRequest->user->company_name,
                ] : null,
                'reviewer' => $quoteRequest->reviewer ? [
                    'id' => $quoteRequest->reviewer->id,
                    'name' => $quoteRequest->reviewer->name,
                    'email' => $quoteRequest->reviewer->email,
                ] : null,
                'items' => $quoteRequest->items->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'product_id' => $item->product_id,
                        'product_name_snapshot' => $item->product_name_snapshot,
                        'sku_snapshot' => $item->sku_snapshot,
                        'quantity' => (int) $item->quantity,
                        'unit_price_snapshot' => $item->unit_price_snapshot !== null ? (float) $item->unit_price_snapshot : null,
                        'line_total_snapshot' => $item->line_total_snapshot !== null ? (float) $item->line_total_snapshot : null,
                        'admin_unit_price' => $item->admin_unit_price !== null ? (float) $item->admin_unit_price : null,
                        'admin_line_total' => $item->admin_line_total !== null ? (float) $item->admin_line_total : null,
                        'customer_notes' => $item->customer_notes,
                        'admin_notes' => $item->admin_notes,
                        'product' => $item->product ? [
                            'id' => $item->product->id,
                            'name' => $item->product->name,
                            'image' => $item->product->image,
                        ] : null,
                    ];
                })->values(),
            ],
        ]);
    }

    public function update(Request $request, QuoteRequest $quoteRequest): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string', 'in:pending,under_review,quoted,rejected,converted'],
            'admin_notes' => ['nullable', 'string'],
            'discount' => ['nullable', 'numeric', 'min:0'],
            'tax' => ['nullable', 'numeric', 'min:0'],
            'expires_at' => ['nullable', 'date'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.id' => ['required', 'integer'],
            'items.*.admin_unit_price' => ['nullable', 'numeric', 'min:0'],
            'items.*.admin_notes' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($validated, $quoteRequest, $request) {
            $quoteRequest->load('items');

            $itemsById = $quoteRequest->items->keyBy('id');
            $subtotal = 0.0;
            $hasAnyAdminPrice = false;

            foreach ($validated['items'] as $itemPayload) {
                $item = $itemsById->get($itemPayload['id']);

                if (! $item) {
                    abort(422, 'One or more quote items are invalid.');
                }

                $adminUnitPrice = array_key_exists('admin_unit_price', $itemPayload)
                    && $itemPayload['admin_unit_price'] !== null
                    ? (float) $itemPayload['admin_unit_price']
                    : null;

                $adminLineTotal = $adminUnitPrice !== null
                    ? $adminUnitPrice * (int) $item->quantity
                    : null;

                if ($adminUnitPrice !== null) {
                    $hasAnyAdminPrice = true;
                    $subtotal += $adminLineTotal;
                }

                $item->update([
                    'admin_unit_price' => $adminUnitPrice,
                    'admin_line_total' => $adminLineTotal,
                    'admin_notes' => $itemPayload['admin_notes'] ?? null,
                ]);
            }

            $discount = isset($validated['discount']) ? (float) $validated['discount'] : (float) ($quoteRequest->discount ?? 0);
            $tax = isset($validated['tax']) ? (float) $validated['tax'] : (float) ($quoteRequest->tax ?? 0);
            $total = max(0, $subtotal - $discount + $tax);

            $status = $validated['status'];
            $quotedAt = $quoteRequest->quoted_at;

            if ($status === 'quoted' && $hasAnyAdminPrice && ! $quotedAt) {
                $quotedAt = now();
            }

            $quoteRequest->update([
                'status' => $status,
                'admin_notes' => $validated['admin_notes'] ?? null,
                'discount' => $discount,
                'tax' => $tax,
                'subtotal' => $subtotal,
                'total' => $total,
                'reviewed_at' => now(),
                'quoted_at' => $quotedAt,
                'expires_at' => $validated['expires_at'] ?? null,
            ]);
        });

        $quoteRequest->refresh();

        if ($quoteRequest->user_id) {
            Notification::create([
                'user_id' => $quoteRequest->user_id,
                'type' => 'quote_request_updated',
                'title' => 'Your Quote Request Was Updated',
                'message' => "Your request {$quoteRequest->reference} is now {$quoteRequest->status}.",
                'action_url' => "/dashboard/requests/{$quoteRequest->id}",
                'level' => $quoteRequest->status === 'quoted' ? 'success' : 'info',
                'data' => [
                    'quote_request_id' => $quoteRequest->id,
                    'reference' => $quoteRequest->reference,
                    'status' => $quoteRequest->status,
                    'total' => $quoteRequest->total,
                ],
            ]);
        }

        return back()->with('success', 'Quote request updated successfully.');
    }
}
