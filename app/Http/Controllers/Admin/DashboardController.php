<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Manufacturer;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $recentProducts = Product::query()
            ->with(['category', 'manufacturer'])
            ->latest()
            ->take(6)
            ->get()
            ->map(function (Product $product) {
                return [
                    'id' => $product->id,
                    'name' => $product->name,
                    'category' => $product->category?->name,
                    'manufacturer' => $product->manufacturer?->name,
                    'href' => route('admin.products.edit', $product->id),
                ];
            })
            ->values();

        $recentOrders = Order::query()
            ->latest()
            ->take(6)
            ->get()
            ->map(function (Order $order) {
                return [
                    'id' => $order->id,
                    'number' => $order->order_number ?? ('#ORD-' . str_pad((string) $order->id, 5, '0', STR_PAD_LEFT)),
                    'customer' => $order->customer_name
                        ?? $order->name
                        ?? optional($order->user)->name
                        ?? 'Customer',
                    'status' => $order->status ?? 'Pending',
                    'href' => '#',
                ];
            })
            ->values();

        $recentActivity = collect([
            $recentProducts->take(3)->map(function (array $product) {
                return [
                    'id' => 'product-' . $product['id'],
                    'title' => 'New product added: ' . $product['name'],
                    'meta' => trim(
                        collect([
                            $product['manufacturer'],
                            $product['category'],
                        ])->filter()->implode(' • ')
                    ) ?: 'Recently added to the catalog',
                    'type' => 'product',
                    'href' => $product['href'],
                ];
            }),
            $recentOrders->take(3)->map(function (array $order) {
                return [
                    'id' => 'order-' . $order['id'],
                    'title' => 'Order received: ' . $order['number'],
                    'meta' => ($order['customer'] ?: 'Customer') . ' • ' . ($order['status'] ?: 'Pending'),
                    'type' => 'order',
                    'href' => $order['href'],
                ];
            }),
        ])
            ->flatten(1)
            ->take(6)
            ->values();

        return Inertia::render('admin/dashboard', [
            'stats' => [
                'products' => Product::count(),
                'manufacturers' => Manufacturer::count(),
                'categories' => Category::count(),
                'users' => User::count(),
                'orders' => Order::count(),
                'requests' => 0,
                'notifications' => 0,
            ],
            'recentActivity' => $recentActivity,
            'recentProducts' => $recentProducts,
            'recentOrders' => $recentOrders,
        ]);
    }
}
