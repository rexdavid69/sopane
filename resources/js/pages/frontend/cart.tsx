import { Link } from '@inertiajs/react';
import {
    Minus,
    Plus,
    ShoppingCart,
    Trash2,
    ArrowRight,
    FileText,
} from 'lucide-react';
import { useCart } from '@/context/cartcontext';
import PublicLayout from '@/layouts/frontend/publiclayout';

function formatPrice(price: number) {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 2,
    }).format(price);
}

export default function CartPage() {
    const {
        cart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
        hasUnpricedItems,
        canCheckout,
    } = useCart();

    const getImageUrl = (path?: string | null) => {
        if (!path) return '';
        if (/^https?:\/\//i.test(path)) return path;

        const appUrl =
            (import.meta.env.VITE_APP_URL as string) || window.location.origin;
        const clean = path.replace(/^\/+/, '').replace(/^storage\//, '');

        return `${appUrl}/storage/${clean}`;
    };

    return (
        <PublicLayout>
            <section className="bg-slate-50 py-12 dark:bg-slate-950">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                                Your Cart
                            </h1>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                                Review your selected products before requesting a quote or placing an order.
                            </p>
                        </div>

                        {cart.length > 0 && (
                            <button
                                onClick={clearCart}
                                className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/30"
                            >
                                Clear Cart
                            </button>
                        )}
                    </div>

                    {cart.length === 0 ? (
                        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                                <ShoppingCart className="h-8 w-8 text-slate-500" />
                            </div>

                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                                Your cart is empty
                            </h2>

                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                                Add products from the manufacturers or products page to continue.
                            </p>

                            <div className="mt-6">
                                <Link
                                    href="/products"
                                    className="inline-flex items-center rounded-lg bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="grid gap-8 lg:grid-cols-3">
                            <div className="lg:col-span-2">
                                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                                        {cart.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                                            >
                                                <div className="flex items-start gap-4">
                                                    <div className="h-20 w-20 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                                                        {item.image ? (
                                                            <img
                                                                src={getImageUrl(item.image)}
                                                                alt={item.name}
                                                                className="h-full w-full object-cover"
                                                            />
                                                        ) : (
                                                            <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                                                                No Image
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="min-w-0">
                                                        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                                                            {item.name}
                                                        </h3>

                                                        {item.manufacturer && (
                                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                                {item.manufacturer}
                                                            </p>
                                                        )}

                                                        {item.sku && (
                                                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                                                SKU: {item.sku}
                                                            </p>
                                                        )}

                                                        <p className="mt-2 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                                                            {item.price !== null
                                                                ? formatPrice(item.price)
                                                                : 'Price on request'}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-3">
                                                    <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700">
                                                        <button
                                                            onClick={() =>
                                                                updateQuantity(item.id, item.quantity - 1)
                                                            }
                                                            className="px-3 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                                                        >
                                                            <Minus className="h-4 w-4" />
                                                        </button>

                                                        <span className="min-w-10 text-center text-sm font-medium text-slate-800 dark:text-slate-200">
                                                            {item.quantity}
                                                        </span>

                                                        <button
                                                            onClick={() =>
                                                                updateQuantity(item.id, item.quantity + 1)
                                                            }
                                                            className="px-3 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                                                        >
                                                            <Plus className="h-4 w-4" />
                                                        </button>
                                                    </div>

                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/30"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                        Cart Summary
                                    </h2>

                                    <div className="mt-6 space-y-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Total Items
                                            </span>
                                            <span className="font-medium text-slate-900 dark:text-white">
                                                {cartCount}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Estimated Total
                                            </span>
                                            <span className="font-semibold text-slate-900 dark:text-white">
                                                {formatPrice(cartTotal)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-6 space-y-3">
                                        <Link
                                            href="/request-quote"
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
                                        >
                                            <FileText className="h-4 w-4" />
                                            Request for Quote
                                        </Link>

                                        <Link
                                            href="/checkout"
                                            className={`inline-flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition ${
                                                canCheckout
                                                    ? 'border-slate-300 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                                                    : 'cursor-not-allowed border-slate-200 text-slate-400 dark:border-slate-800 dark:text-slate-500'
                                            }`}
                                        >
                                            Proceed to Order
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </div>

                                    {hasUnpricedItems && (
                                        <p className="mt-4 text-xs leading-5 text-amber-600 dark:text-amber-400">
                                            One or more items require a quote first, so direct checkout is not available for this cart.
                                        </p>
                                    )}

                                    <p className="mt-4 text-xs leading-5 text-slate-500 dark:text-slate-400">
                                        Final pricing, shipping, installation, and availability may depend on your requirements and location.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
