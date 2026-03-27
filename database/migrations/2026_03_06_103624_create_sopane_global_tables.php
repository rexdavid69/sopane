<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // -------------------------------
        // USERS TABLE
        // -------------------------------
        Schema::dropIfExists('users'); // Remove old table to avoid conflicts
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('role')->default('user');
            $table->text('two_factor_secret')->nullable();
            $table->text('two_factor_recovery_codes')->nullable();
            $table->timestamp('two_factor_confirmed_at')->nullable();
            $table->string('remember_token', 100)->nullable();
            $table->string('phone', 30)->nullable();
            $table->string('company_name')->nullable();
            $table->string('job_title')->nullable();
            $table->string('country')->nullable();
            $table->string('state')->nullable();
            $table->string('city')->nullable();
            $table->string('address_line1')->nullable();
            $table->string('address_line2')->nullable();
            $table->string('postal_code', 20)->nullable();
            $table->enum('preferred_contact', ['email', 'phone', 'whatsapp'])->default('email');
            $table->string('timezone')->nullable();
            $table->string('locale', 10)->nullable();
            $table->json('notification_preferences')->nullable();
            $table->timestamps();
        });

        // -------------------------------
        // ADMINS TABLE
        // -------------------------------
        Schema::dropIfExists('admins');
        Schema::create('admins', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('password');
            $table->string('remember_token', 100)->nullable();
            $table->timestamps();
        });

        // -------------------------------
        // MANUFACTURERS (formerly Producers)
        // -------------------------------
        Schema::create('manufacturers', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->text('description')->nullable();
            $table->string('logo')->nullable();
            $table->timestamps();
        });

        // -------------------------------
        // CATEGORIES
        // -------------------------------
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->foreignId('parent_id')->nullable()->constrained('categories')->cascadeOnDelete();
            $table->timestamps();
        });

        // -------------------------------
        // MANUFACTURER CATEGORIES
        // -------------------------------
        Schema::create('manufacturer_categories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('manufacturer_id')->constrained('manufacturers')->cascadeOnDelete();
            $table->foreignId('category_id')->nullable()->constrained('categories')->nullOnDelete();
            $table->string('name');
            $table->integer('sort_priority')->default(100);
            $table->string('slug');
            $table->foreignId('parent_id')->nullable()->constrained('manufacturer_categories')->nullOnDelete();
            $table->timestamps();
        });

        // -------------------------------
        // PRODUCTS
        // -------------------------------
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->decimal('price', 15, 2);
            $table->integer('stock')->default(0);
            $table->string('image')->nullable();
            $table->foreignId('manufacturer_id')->nullable()->constrained('manufacturers')->nullOnDelete();
            $table->foreignId('category_id')->nullable()->constrained('categories')->nullOnDelete();
            $table->foreignId('manufacturer_category_id')->nullable()->constrained('manufacturer_categories')->nullOnDelete();
            $table->timestamps();
        });

        // -------------------------------
        // PRODUCT FEATURES
        // -------------------------------
        Schema::create('product_features', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
            $table->string('feature');
            $table->timestamps();
        });

        // -------------------------------
        // PRODUCT SPECIFICATIONS
        // -------------------------------
        Schema::create('product_specifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
            $table->string('key');
            $table->text('value');
            $table->timestamps();
        });

        // -------------------------------
        // ORDERS
        // -------------------------------
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->decimal('total', 10, 2);
            $table->string('status')->default('pending');
            $table->string('payment_status')->default('pending');
            $table->string('payment_method')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        // -------------------------------
        // ORDER ITEMS
        // -------------------------------
        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained('orders')->cascadeOnDelete();
            $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
            $table->integer('quantity')->default(1);
            $table->decimal('price', 10, 2);
            $table->decimal('subtotal', 10, 2);
            $table->timestamps();
        });

        // -------------------------------
        // QUOTE REQUESTS
        // -------------------------------
        Schema::create('quote_requests', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->string('reference')->unique();

            $table->string('full_name');
            $table->string('email');
            $table->string('phone')->nullable();

            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('country')->nullable();

            $table->text('notes')->nullable();
            $table->text('admin_notes')->nullable();

            $table->string('status')->default('pending');

            $table->decimal('subtotal', 12, 2)->nullable();
            $table->decimal('discount', 12, 2)->default(0.00);
            $table->decimal('tax', 12, 2)->default(0.00);
            $table->decimal('total', 12, 2)->nullable();

            $table->foreignId('reviewed_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamp('reviewed_at')->nullable();
            $table->timestamp('quoted_at')->nullable();
            $table->timestamp('expires_at')->nullable();

            $table->foreignId('converted_order_id')
                ->nullable()
                ->constrained('orders')
                ->nullOnDelete();

            $table->timestamp('converted_at')->nullable();

            $table->timestamps();
        });

        // -------------------------------
        // QUOTE REQUEST ITEMS
        // -------------------------------
        Schema::create('quote_request_items', function (Blueprint $table) {
            $table->id();

            $table->foreignId('quote_request_id')
                ->constrained('quote_requests')
                ->cascadeOnDelete();

            $table->foreignId('product_id')
                ->nullable()
                ->constrained('products')
                ->nullOnDelete();

            $table->integer('quantity')->default(1);

            $table->string('product_name_snapshot');
            $table->string('sku_snapshot')->nullable();

            $table->decimal('unit_price_snapshot', 12, 2)->nullable();
            $table->decimal('line_total_snapshot', 12, 2)->nullable();

            $table->decimal('admin_unit_price', 12, 2)->nullable();
            $table->decimal('admin_line_total', 12, 2)->nullable();

            $table->text('customer_notes')->nullable();
            $table->text('admin_notes')->nullable();

            $table->timestamps();
        });

        // -------------------------------
        // PAYMENTS
        // -------------------------------
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained('orders')->cascadeOnDelete();
            $table->string('reference')->nullable();
            $table->decimal('amount', 10, 2)->default(0.00);
            $table->string('status')->default('pending');
            $table->string('method')->nullable();
            $table->json('transaction_data')->nullable();
            $table->timestamps();
        });

        // -------------------------------
        // SHIPPING ADDRESSES
        // -------------------------------
        Schema::create('shipping_addresses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained('orders')->cascadeOnDelete();
            $table->string('full_name');
            $table->string('email');
            $table->string('phone');
            $table->text('address');
            $table->string('city');
            $table->string('state');
            $table->string('country');
            $table->timestamps();
        });

        // -------------------------------
        // NOTIFICATIONS
        // -------------------------------
        Schema::create('notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('type', 50);
            $table->string('title');
            $table->text('message')->nullable();
            $table->string('action_url')->nullable();
            $table->string('level', 20)->default('info');
            $table->json('data')->nullable();
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
        });

        // -------------------------------
        // CARTS
        // -------------------------------
        Schema::create('carts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('product_id')->nullable()->constrained('products')->nullOnDelete();
            $table->integer('quantity')->default(1);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('carts');
        Schema::dropIfExists('notifications');
        Schema::dropIfExists('shipping_addresses');
        Schema::dropIfExists('payments');
        Schema::dropIfExists('quote_request_items');
        Schema::dropIfExists('quote_requests');
        Schema::dropIfExists('order_items');
        Schema::dropIfExists('orders');
        Schema::dropIfExists('product_specifications');
        Schema::dropIfExists('product_features');
        Schema::dropIfExists('products');
        Schema::dropIfExists('manufacturer_categories');
        Schema::dropIfExists('categories');
        Schema::dropIfExists('manufacturers');
        Schema::dropIfExists('admins');
        Schema::dropIfExists('users');
    }
};
