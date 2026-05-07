<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\QuoteRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function overview(Request $request)
    {
        $user = $request->user();

        $openRequests = QuoteRequest::where('user_id', $user->id)
            ->whereNotIn('status', ['Completed', 'Closed'])
            ->count();

        $pendingQuotes = QuoteRequest::where('user_id', $user->id)
            ->where('status', 'Quoted')
            ->count();

        $activeOrders = Order::where('user_id', $user->id)
            ->whereNotIn('status', ['Delivered', 'Cancelled'])
            ->count();

        $documents = QuoteRequest::where('user_id', $user->id)->count()
            + Order::where('user_id', $user->id)->count();

        $activities = collect([
            ...QuoteRequest::where('user_id', $user->id)
                ->latest()
                ->take(5)
                ->get()
                ->map(function ($quote) {
                    return [
                        'title' => 'Quote Request #' . $quote->reference,
                        'description' => 'Your request is being processed.',
                        'time' => $quote->created_at->diffForHumans(),
                        'status' => $quote->status === 'Quoted'
                            ? 'success'
                            : 'info',
                    ];
                }),

            ...Order::where('user_id', $user->id)
                ->latest()
                ->take(5)
                ->get()
                ->map(function ($order) {
                    return [
                        'title' => 'Order #' . $order->id,
                        'description' => 'Order currently in processing.',
                        'time' => $order->created_at->diffForHumans(),
                        'status' => 'success',
                    ];
                }),
        ])
        ->sortByDesc('time')
        ->take(6)
        ->values();

        return Inertia::render('frontend/dashboard/overview', [
            'stats' => [
                'openRequests' => $openRequests,
                'pendingQuotes' => $pendingQuotes,
                'activeOrders' => $activeOrders,
                'documents' => $documents,
            ],

            'activities' => $activities,
        ]);
    }
}