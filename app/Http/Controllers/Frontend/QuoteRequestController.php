<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\QuoteRequest;
use App\Models\Notification;
use App\Models\User;
use App\Models\Admin;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class QuoteRequestController extends Controller
{
    public function create(Request $request): Response
    {
        $user = $request->user();

        $cartItems = Cart::query()
            ->with('product')
            ->where('user_id', $user->id)
            ->get()
            ->filter(fn(Cart $cartItem) => $cartItem->product)
            ->values();

        $items = $cartItems->map(function (Cart $cartItem) {
            return [
                'product_id' => $cartItem->product->id,
                'name' => $cartItem->product->name,
                'sku' => $cartItem->product->sku,
                'image' => $cartItem->product->image,
                'quantity' => (int) $cartItem->quantity,
                'price' => $cartItem->product->price !== null
                    ? (float) $cartItem->product->price
                    : null,
            ];
        })->values();

        return Inertia::render('frontend/requestquote', [
            'cartItems' => $items,
            'formDefaults' => [
                'full_name' => $user->name ?? '',
                'email' => $user->email ?? '',
                'phone' => $user->phone ?? '',
                'address' => collect([
                    $user->address_line1 ?? null,
                    $user->address_line2 ?? null,
                ])->filter()->implode(', '),
                'city' => $user->city ?? '',
                'state' => $user->state ?? '',
                'country' => $user->country ?? '',
                'notes' => '',
            ],
        ]);

        $admins = User::query()
            ->where('role', 'admin')
            ->get();

        foreach ($admins as $admin) {
            Notification::create([
                'user_id' => $admin->id,
                'type' => 'quote_request_submitted',
                'title' => 'New Quote Request Submitted',
                'message' => "Quote request {$createdQuoteRequest->reference} was submitted by {$createdQuoteRequest->full_name}.",
                'action_url' => "/admin/requests/{$createdQuoteRequest->id}",
                'level' => 'info',
                'data' => [
                    'quote_request_id' => $createdQuoteRequest->id,
                    'reference' => $createdQuoteRequest->reference,
                    'status' => $createdQuoteRequest->status,
                ],
            ]);
        }
    }

    public function store(Request $request): RedirectResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:255'],
            'address' => ['nullable', 'string', 'max:255'],
            'city' => ['nullable', 'string', 'max:255'],
            'state' => ['nullable', 'string', 'max:255'],
            'country' => ['nullable', 'string', 'max:255'],
            'notes' => ['nullable', 'string'],
        ]);

        $cartItems = Cart::query()
            ->with('product')
            ->where('user_id', $user->id)
            ->get()
            ->filter(fn(Cart $cartItem) => $cartItem->product)
            ->values();

        if ($cartItems->isEmpty()) {
            return back()->with('error', 'Your cart is empty.');
        }

        DB::transaction(function () use ($validated, $cartItems, $user) {
            $quoteRequest = QuoteRequest::create([
                'user_id' => $user->id,
                'reference' => $this->generateReference(),
                'full_name' => $validated['full_name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?? null,
                'address' => $validated['address'] ?? null,
                'city' => $validated['city'] ?? null,
                'state' => $validated['state'] ?? null,
                'country' => $validated['country'] ?? null,
                'notes' => $validated['notes'] ?? null,
                'status' => 'pending',
                'subtotal' => 0,
                'discount' => 0,
                'tax' => 0,
                'total' => 0,
            ]);

            $subtotal = 0;

            foreach ($cartItems as $cartItem) {
                $product = $cartItem->product;
                $unitPriceSnapshot = $product->price !== null ? (float) $product->price : null;
                $lineTotalSnapshot = $unitPriceSnapshot !== null
                    ? $unitPriceSnapshot * (int) $cartItem->quantity
                    : null;

                $quoteRequest->items()->create([
                    'product_id' => $product->id,
                    'quantity' => (int) $cartItem->quantity,
                    'product_name_snapshot' => $product->name,
                    'sku_snapshot' => $product->sku,
                    'unit_price_snapshot' => $unitPriceSnapshot,
                    'line_total_snapshot' => $lineTotalSnapshot,
                ]);

                if ($lineTotalSnapshot !== null) {
                    $subtotal += $lineTotalSnapshot;
                }
            }

            $quoteRequest->update([
                'subtotal' => $subtotal,
                'total' => $subtotal,
            ]);

            Cart::query()
                ->where('user_id', $user->id)
                ->delete();
        });

        $cart = session('cart', []);

foreach ($cart as $item) {
    if ($item['price'] !== null) {
        abort(400, 'RFQ only allowed for unpriced items');
    }
}

        return to_route('dashboard.requests')
            ->with('success', 'Quote request submitted successfully.');
    }

    public function index(Request $request): Response
    {
        $requests = QuoteRequest::query()
            ->withCount('items')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get()
            ->map(function (QuoteRequest $quoteRequest) {
                return [
                    'id' => $quoteRequest->id,
                    'reference' => $quoteRequest->reference,
                    'status' => $quoteRequest->status,
                    'items_count' => $quoteRequest->items_count,
                    'total' => $quoteRequest->total !== null ? (float) $quoteRequest->total : null,
                    'created_at' => optional($quoteRequest->created_at)?->toDateTimeString(),
                    'quoted_at' => optional($quoteRequest->quoted_at)?->toDateTimeString(),
                ];
            })
            ->values();

        return Inertia::render('frontend/dashboard/request/index', [
            'requests' => $requests,
        ]);
    }

    public function show(Request $request, QuoteRequest $quoteRequest): Response
    {
        abort_unless($quoteRequest->user_id === $request->user()->id, 403);

        $quoteRequest->load(['items.product', 'reviewer']);

        return Inertia::render('frontend/dashboard/request/show', [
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

    protected function generateReference(): string
    {
        do {
            $reference = 'QR-' . now()->format('Ymd') . '-' . str_pad((string) random_int(1, 9999), 4, '0', STR_PAD_LEFT);
        } while (QuoteRequest::query()->where('reference', $reference)->exists());

        return $reference;
    }

    public function accept(QuoteRequest $quoteRequest) {

        abort_unless($quoteRequest->user_id === auth()->id(), 403);


        if (!in_array($quoteRequest->status, ['sent', 'under_review'])) {
            return back()->with('error', 'This quote cannot be accepted.');
        }


        $quoteRequest->update([
            'status' => 'accepted',
            'accepted_at' => now(),
        ]);


   return redirect()->route('dashboard.quotes.checkout', [
    'quoteRequest' => $quoteRequest->id
]);
    }

   public function decline(QuoteRequest $quoteRequest)
{
    abort_unless($quoteRequest->user_id === auth()->id(), 403);

    $quoteRequest->update([
        'status' => 'rejected',
    ]);

    return back()->with('success', 'Quote declined.');
}

public function quotesIndex(Request $request): Response
{
    $quotes = QuoteRequest::query()
        ->where('user_id', $request->user()->id)
        ->whereIn('status', ['quoted', 'accepted', 'converted', 'expired'])
        ->latest()
        ->get()
        ->map(function (QuoteRequest $quote) {
            return [
                'id' => $quote->id,
                'reference' => $quote->reference,
                'title' => "Quotation for " . ($quote->items->first()->product_name_snapshot ?? 'Items'),
                'issuedAt' => optional($quote->quoted_at)->format('M d, Y') ?? $quote->created_at->format('M d, Y'),
                'validUntil' => optional($quote->expires_at)->format('M d, Y') ?? 'N/A',
                'amount' => '₦' . number_format($quote->total, 2),
                'status' => ucfirst(str_replace('_', ' ', $quote->status)),
                'items' => $quote->items()->count() . ' line items',
                'note' => $quote->admin_notes ?? 'No specific notes.',
            ];
        });

    return Inertia::render('frontend/dashboard/quotes/index', [
        'quotes' => $quotes
    ]);
}
}
