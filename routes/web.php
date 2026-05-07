<?php

use App\Http\Controllers\Frontend\CartController;
use App\Http\Controllers\Frontend\CartOrderController;
use App\Http\Controllers\Frontend\DashboardController;
use App\Http\Controllers\Frontend\ManufacturerController;
use App\Http\Controllers\Frontend\ProductController;
use App\Http\Controllers\Frontend\OrderController;
use App\Http\Controllers\Frontend\PaymentController;
use App\Http\Controllers\Frontend\PaystackController;
use App\Http\Controllers\Frontend\QuoteRequestController;
use App\Http\Controllers\Frontend\QuoteCheckoutController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| PUBLIC ROUTES
|--------------------------------------------------------------------------
*/

// Home
Route::inertia('/', 'welcome', [
    'canRegister' => \Laravel\Fortify\Features::enabled(
        \Laravel\Fortify\Features::registration()
    ),
])->name('home');

// Static pages
Route::get('/about', fn() => Inertia::render('frontend/about'))->name('about');
Route::get('/solutions', fn() => Inertia::render('frontend/solutions'))->name('solutions');
Route::get('/contact', fn() => Inertia::render('frontend/contact'))->name('contact');

// Products & Manufacturers
Route::get('/products', [ProductController::class, 'index'])->name('products.index');
Route::get('/manufacturers', [ManufacturerController::class, 'index'])->name('manufacturers');
Route::get('/manufacturer/{id}/products', [ManufacturerController::class, 'show'])->name('manufacturer.products');

/*
|--------------------------------------------------------------------------
| CART (PUBLIC)
|--------------------------------------------------------------------------
*/

Route::get('/cart', fn() => Inertia::render('frontend/cart'))->name('cart');
Route::post('/cart', [CartController::class, 'store'])->name('cart.store');
Route::patch('/cart/{product}', [CartController::class, 'update'])->name('cart.update');
Route::delete('/cart/{product}', [CartController::class, 'destroy'])->name('cart.destroy');
Route::delete('/cart', [CartController::class, 'clear'])->name('cart.clear');

/*
|--------------------------------------------------------------------------
| AUTH PROTECTED ROUTES
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'verified'])->group(function () {

    /*
    |--------------------------------------------------------------------------
    | RFQ (QUOTE SYSTEM)
    |--------------------------------------------------------------------------
    */

    Route::get('/request-quote', [QuoteRequestController::class, 'create'])
        ->name('request.quote');

    Route::post('/request-quote', [QuoteRequestController::class, 'store'])
        ->name('request.quote.store');

    /*
    |--------------------------------------------------------------------------
    | DASHBOARD
    |--------------------------------------------------------------------------
    */

    Route::prefix('dashboard')->name('dashboard.')->group(function () {

        Route::get('/', [DashboardController::class, 'overview'])
    ->name('index');

        /*
        |--------------------------------------------------------------------------
        | QUOTES FLOW
        |--------------------------------------------------------------------------
        */

        Route::get('/requests', [QuoteRequestController::class, 'index'])
            ->name('requests');

        Route::get('/requests/{quoteRequest}', [QuoteRequestController::class, 'show'])
            ->name('requests.show');

        Route::post('/requests/{quoteRequest}/accept', [QuoteRequestController::class, 'accept'])
            ->name('requests.accept');

        Route::post('/requests/{quoteRequest}/decline', [QuoteRequestController::class, 'decline'])
            ->name('requests.decline');

        Route::get('/quotes', [QuoteRequestController::class, 'quotesIndex'])
            ->name('quotes');

        /*
        |--------------------------------------------------------------------------
        | QUOTE CHECKOUT
        |--------------------------------------------------------------------------
        */

        Route::get('/quotes/{quoteRequest}/checkout', [QuoteCheckoutController::class, 'show'])
            ->name('quotes.checkout');

        Route::post('/quotes/{quoteRequest}/checkout', [QuoteCheckoutController::class, 'store'])
            ->name('quotes.checkout.store');

        /*
        |--------------------------------------------------------------------------
        | ORDERS
        |--------------------------------------------------------------------------
        */

        Route::post('/orders/create-from-cart', [CartOrderController::class, 'store'])
        ->name('orders.create');

        Route::get('/orders', [OrderController::class, 'index'])
            ->name('orders');

        Route::get('/orders/{order}', [OrderController::class, 'show'])
            ->name('orders.show');

        Route::post('/orders/{id}/payment-proof', [PaymentController::class, 'uploadProof']);

        /*
        |--------------------------------------------------------------------------
        | DIRECT CHECKOUT (FIXED)
        |--------------------------------------------------------------------------
        */

        Route::get('/checkout', [DirectCheckoutController::class, 'index'])
            ->name('checkout');

        Route::post('/checkout', [DirectCheckoutController::class, 'store'])
            ->name('checkout.store');

        /*
        |--------------------------------------------------------------------------
        | PAYSTACK
        |--------------------------------------------------------------------------
        */

        Route::get('/orders/{order}/pay', [PaystackController::class, 'initialize'])
            ->name('paystack.initialize');

        Route::get('/paystack/callback', [PaystackController::class, 'callback'])
            ->name('paystack.callback');

        /*
        |--------------------------------------------------------------------------
        | INVOICE
        |--------------------------------------------------------------------------
        */

        Route::get('/orders/{order}/invoice', [OrderController::class, 'downloadInvoice'])
            ->name('orders.invoice');

        /*
        |--------------------------------------------------------------------------
        | ACCOUNT
        |--------------------------------------------------------------------------
        */

        Route::prefix('account')->name('account.')->group(function () {

            Route::get('/profile', fn() =>
                Inertia::render('frontend/dashboard/accounts/profile')
            )->name('profile');

            Route::get('/company', fn() =>
                Inertia::render('frontend/dashboard/accounts/company')
            )->name('company');

            Route::get('/security', fn() =>
                Inertia::render('frontend/dashboard/accounts/security')
            )->name('security');
        });

        /*
        |--------------------------------------------------------------------------
        | NOTIFICATIONS
        |--------------------------------------------------------------------------
        */

        Route::post('/notifications/{notification}/read', function (\Illuminate\Http\Request $request, \App\Models\Notification $notification) {
            abort_unless($notification->user_id === $request->user()->id, 403);
            $notification->update(['read_at' => now()]);
            return back();
        })->name('notifications.read');

        Route::post('/notifications/read-all', function (\Illuminate\Http\Request $request) {
            $request->user()->unreadNotifications()->update(['read_at' => now()]);
            return back();
        })->name('notifications.readAll');

        /*
        |--------------------------------------------------------------------------
        | DOCUMENTS
        |--------------------------------------------------------------------------
        */

        Route::get('/documents', fn() =>
            Inertia::render('frontend/dashboard/documents/index')
        )->name('documents');
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/admin.php';