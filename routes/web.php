<?php

use App\Http\Controllers\Frontend\CartController;
use App\Http\Controllers\Frontend\ManufacturerController;
use App\Http\Controllers\Frontend\ProductController;
use App\Http\Controllers\Frontend\QuoteRequestController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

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

// Products
Route::get('/products', [ProductController::class, 'index'])
    ->name('products.index');

// Manufacturers
Route::get('/manufacturers', [ManufacturerController::class, 'index'])
    ->name('manufacturers');

Route::get('/manufacturer/{id}/products', [ManufacturerController::class, 'show'])
    ->name('manufacturer.products');

// Public cart flow
Route::get('/cart', fn() => Inertia::render('frontend/cart'))
    ->name('cart');

Route::post('/cart', [CartController::class, 'store'])
    ->name('cart.store');

Route::patch('/cart/{product}', [CartController::class, 'update'])
    ->name('cart.update');

Route::delete('/cart/{product}', [CartController::class, 'destroy'])
    ->name('cart.destroy');

Route::delete('/cart', [CartController::class, 'clear'])
    ->name('cart.clear');

// Protected RFQ / checkout flow
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/request-quote', [QuoteRequestController::class, 'create'])
        ->name('request.quote');

    Route::post('/request-quote', [QuoteRequestController::class, 'store'])
        ->name('request.quote.store');

    Route::get('/checkout', fn() => Inertia::render('frontend/checkout/checkout'))
        ->name('checkout');

    Route::get('/checkout/thank-you', fn() => Inertia::render('frontend/checkout/checkout-thankyou'))
        ->name('checkout.thankyou');
});

// Authenticated client portal
Route::middleware(['auth', 'verified'])
    ->prefix('dashboard')
    ->name('dashboard.')
    ->group(function () {
        Route::get('/', fn() => Inertia::render('frontend/dashboard/overview'))
            ->name('index');

        Route::get('/requests', [QuoteRequestController::class, 'index'])
            ->name('requests');

        Route::get('/requests/{quoteRequest}', [QuoteRequestController::class, 'show'])
            ->name('requests.show');

        Route::get('/quotes', fn() => Inertia::render('frontend/dashboard/quotes/index'))
            ->name('quotes');

        Route::get('/orders', fn() => Inertia::render('frontend/dashboard/orders/index'))
            ->name('orders');

        Route::get('/documents', fn() => Inertia::render('frontend/dashboard/documents/index'))
            ->name('documents');

        Route::prefix('account')->name('account.')->group(function () {
            Route::get('/profile', fn() => Inertia::render('frontend/dashboard/accounts/profile'))
                ->name('profile');

            Route::get('/company', fn() => Inertia::render('frontend/dashboard/accounts/company'))
                ->name('company');

            Route::get('/security', fn() => Inertia::render('frontend/dashboard/accounts/security'))
                ->name('security');
        });
    });

require __DIR__ . '/settings.php';
require __DIR__ . '/admin.php';
