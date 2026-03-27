import { Link } from '@inertiajs/react';
import { AlertCircle, FileText, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/cartcontext';
import PublicLayout from '@/layouts/frontend/publiclayout';

function formatPrice(price: number) {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 2,
    }).format(price);
}

export default function CheckoutPage() {
    const { cart, cartCount, cartTotal, hasUnpricedItems, canCheckout } = useCart();

    return (
        <PublicLayout>
            <section className="py-12">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                        Checkout
                    </h1>

                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        Checkout is only available for products with confirmed pricing.
                    </p>

                    {cart.length === 0 ? (
                        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="h-6 w-6 text-slate-500" />
                                <div>
                                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                        Your cart is empty
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                        Add priced products before proceeding to checkout.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6">
                                <Link
                                    href="/products"
                                    className="inline-flex items-center rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
                                >
                                    Browse Products
                                </Link>
                            </div>
                        </div>
                    ) : hasUnpricedItems || !canCheckout ? (
                        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-8 shadow-sm dark:border-amber-900/40 dark:bg-amber-950/20">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="mt-0.5 h-5 w-5 text-amber-700 dark:text-amber-400" />
                                <div>
                                    <h2 className="text-lg font-semibold text-amber-900 dark:text-amber-300">
                                        Checkout is not available for this cart
                                    </h2>
                                    <p className="mt-2 text-sm leading-6 text-amber-800 dark:text-amber-400">
                                        One or more items in your cart do not have a confirmed price yet.
                                        Products without pricing must go through the Request for Quote flow first.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 rounded-2xl border border-amber-200 bg-white p-5 dark:border-amber-900/30 dark:bg-slate-900">
                                <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
                                    Cart Items
                                </h3>

                                <div className="space-y-3">
                                    {cart.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between border-b border-slate-100 pb-3 text-sm dark:border-slate-800"
                                        >
                                            <div>
                                                <p className="font-medium text-slate-800 dark:text-slate-200">
                                                    {item.name}
                                                </p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                                    Qty: {item.quantity}
                                                </p>
                                            </div>

                                            <span
                                                className={`text-sm font-medium ${
                                                    item.price !== null
                                                        ? 'text-emerald-600 dark:text-emerald-400'
                                                        : 'text-amber-700 dark:text-amber-400'
                                                }`}
                                            >
                                                {item.price !== null
                                                    ? formatPrice(item.price)
                                                    : 'Requires quote'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    href="/request-quote"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
                                >
                                    <FileText className="h-4 w-4" />
                                    Request for Quote
                                </Link>

                                <Link
                                    href="/products"
                                    className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
                                    Checkout Ready
                                </h2>

                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    All items in your cart have pricing, so this cart is eligible for direct checkout.
                                    Next, we can build the real checkout form and order submission flow here.
                                </p>

                                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                                    <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                                        This cart is ready for checkout.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
                                    Order Summary
                                </h2>

                                <div className="space-y-3">
                                    {cart.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between border-b border-slate-100 pb-3 text-sm dark:border-slate-800"
                                        >
                                            <div>
                                                <span className="text-slate-800 dark:text-slate-200">
                                                    {item.name}
                                                </span>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                                    Qty: {item.quantity}
                                                </p>
                                            </div>

                                            <span className="font-medium text-slate-800 dark:text-slate-200">
                                                {item.price !== null
                                                    ? formatPrice(item.price * item.quantity)
                                                    : '—'}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4 space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500 dark:text-slate-400">
                                            Total Items
                                        </span>
                                        <span className="font-medium text-slate-900 dark:text-white">
                                            {cartCount}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-base font-semibold">
                                        <span className="text-slate-900 dark:text-white">Total</span>
                                        <span className="text-slate-900 dark:text-white">
                                            {formatPrice(cartTotal)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
