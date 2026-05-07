import { Link, router } from '@inertiajs/react';
import {
    Minus,
    Plus,
    ShoppingCart,
    Trash2,
    ArrowRight,
    FileText,
    CreditCard,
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
        hasOnlyPricedItems,
    } = useCart();

    const getImageUrl = (path?: string | null) => {
        if (!path) return '';
        if (path.startsWith('http')) return path;

        return `/storage/${path.replace(/^storage\//, '')}`;
    };

    // ✅ DIRECT ORDER (NEW FLOW)
    const proceedToOrder = () => {
        router.post('/cart/order', {}, {
            preserveScroll: true,
        });
    };

    return (
        <PublicLayout>
            <section className="bg-slate-50 py-12 dark:bg-slate-950">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* HEADER */}
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                                Your Cart
                            </h1>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                                Priced items go directly to order. Unpriced items go to quote.
                            </p>
                        </div>

                        {cart.length > 0 && (
                            <button
                                onClick={clearCart}
                                className="rounded-lg border border-red-200 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                                Clear Cart
                            </button>
                        )}
                    </div>

                    {/* EMPTY */}
                    {cart.length === 0 ? (
                        <div className="rounded-2xl border bg-white p-12 text-center">
                            <ShoppingCart className="mx-auto mb-4 h-10 w-10 text-slate-400" />
                            <h2 className="text-lg font-semibold">Cart is empty</h2>

                            <Link
                                href="/products"
                                className="mt-6 inline-block rounded-lg bg-cyan-600 px-5 py-3 text-white"
                            >
                                Browse Products
                            </Link>
                        </div>
                    ) : (
                        <div className="grid gap-8 lg:grid-cols-3">

                            {/* ITEMS */}
                            <div className="lg:col-span-2 space-y-4">
                                {cart.map((item) => (
                                    <div key={item.id} className="rounded-xl border p-4 bg-white">

                                        <div className="flex gap-4">
                                            <div className="h-20 w-20 bg-slate-100 rounded-lg overflow-hidden">
                                                {item.image ? (
                                                    <img
                                                        src={getImageUrl(item.image)}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center text-xs text-slate-400">
                                                        No Image
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex-1">
                                                <h3 className="font-semibold">{item.name}</h3>

                                                <p className="text-sm text-slate-500">
                                                    {item.manufacturer}
                                                </p>

                                                <p className="text-sm mt-1">
                                                    {item.price !== null
                                                        ? formatPrice(item.price)
                                                        : 'Price on request'}
                                                </p>
                                            </div>

                                            <button onClick={() => removeFromCart(item.id)}>
                                                <Trash2 className="h-4 w-4 text-red-500" />
                                            </button>
                                        </div>

                                        {/* QTY */}
                                        <div className="mt-4 flex justify-between items-center">
                                            <div className="flex border rounded-lg">
                                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                                    <Minus className="h-4 w-4 px-3" />
                                                </button>

                                                <span className="px-4">{item.quantity}</span>

                                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                                    <Plus className="h-4 w-4 px-3" />
                                                </button>
                                            </div>

                                            <div>
                                                {item.price !== null
                                                    ? formatPrice(item.price * item.quantity)
                                                    : '—'}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* SUMMARY */}
                            <div className="rounded-xl border bg-white p-6 h-fit">
                                <h2 className="font-semibold mb-4">Summary</h2>

                                <div className="flex justify-between text-sm mb-2">
                                    <span>Items</span>
                                    <span>{cartCount}</span>
                                </div>

                                <div className="flex justify-between font-semibold mb-4">
                                    <span>Total</span>
                                    <span>
                                        {hasOnlyPricedItems
                                            ? formatPrice(cartTotal)
                                            : 'Mixed / Quote required'}
                                    </span>
                                </div>

                                {/* RFQ */}
                                {hasUnpricedItems && (
                                    <Link
                                        href="/request-quote"
                                        className="w-full block text-center bg-cyan-600 text-white py-3 rounded-lg mb-2"
                                    >
                                        <FileText className="inline mr-2 h-4 w-4" />
                                        Request Quote
                                    </Link>
                                )}

                                {/* DIRECT ORDER (NEW FLOW) */}
                                {hasOnlyPricedItems && (
                                    <button
                                        onClick={proceedToOrder}
                                        className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg"
                                    >
                                        <CreditCard className="h-4 w-4" />
                                        Proceed to Order
                                    </button>
                                )}

                                {/* MIXED CART WARNING */}
                                {hasUnpricedItems && hasOnlyPricedItems && (
                                    <p className="text-xs text-amber-500 mt-3">
                                        Cart contains both priced and unpriced items.
                                        Please separate checkout flow.
                                    </p>
                                )}
                            </div>

                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}