import { Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    AlertCircle,
    FileText,
    LogIn,
    Minus,
    Plus,
    ShoppingCart,
    Trash2,
    X,
} from 'lucide-react';
import { useEffect } from 'react';
import { useCart } from '@/context/cartcontext';

interface AuthUser {
    id: number;
    name: string;
    email?: string;
}

interface CustomPageProps {
    auth?: {
        user?: AuthUser | null;
    };
    [key: string]: unknown;
}

function formatPrice(price: number) {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 2,
    }).format(price);
}

export default function CartDrawer() {
    const page = usePage<CustomPageProps>();
    const user = page.props.auth?.user ?? null;

    const {
        cart,
        isCartOpen,
        closeCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
        hasUnpricedItems,
        canCheckout,
    } = useCart();

    const requestQuoteHref = '/request-quote';
    const checkoutHref = '/checkout';

    useEffect(() => {
        if (!isCartOpen) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeCart();
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isCartOpen, closeCart]);

    return (
        <>
            <div
                className={`fixed inset-0 z-70 bg-black/50 transition-opacity duration-300 ${
                    isCartOpen
                        ? 'pointer-events-auto opacity-100'
                        : 'pointer-events-none opacity-0'
                }`}
                onClick={closeCart}
            />

            <aside
                className={`fixed top-0 right-0 z-80 flex h-full w-full max-w-md transform flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform duration-300 dark:border-white/10 dark:bg-slate-950 ${
                    isCartOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
                aria-hidden={!isCartOpen}
            >
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-white/10">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                            Your Cart
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            {cartCount} item{cartCount === 1 ? '' : 's'}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeCart}
                        className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                        aria-label="Close cart"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                            <ShoppingCart className="h-8 w-8 text-slate-500" />
                        </div>

                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                            Your cart is empty
                        </h3>

                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                            Add products to your cart and continue browsing
                            without leaving the page.
                        </p>

                        <button
                            type="button"
                            onClick={closeCart}
                            className="mt-6 rounded-xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700"
                        >
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex-1 overflow-y-auto px-5 py-4">
                            {!user && (
                                <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
                                    <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                                        Sign in required
                                    </p>
                                    <p className="mt-1 text-xs leading-5 text-amber-700 dark:text-amber-400">
                                        You can add products to cart freely, but
                                        you need to sign in before requesting a
                                        quote or proceeding to checkout.
                                    </p>
                                </div>
                            )}

                            {hasUnpricedItems && (
                                <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
                                    <div className="flex items-start gap-3">
                                        <AlertCircle className="mt-0.5 h-5 w-5 text-amber-700 dark:text-amber-400" />
                                        <div>
                                            <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                                                Some items require quotation
                                            </p>
                                            <p className="mt-1 text-xs leading-5 text-amber-700 dark:text-amber-400">
                                                Checkout is only available when
                                                all items in the cart have
                                                confirmed pricing. Since one or
                                                more items are unpriced, this
                                                cart must go through the Request
                                                for Quote flow.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-4">
                                {cart.map((item) => (
                                    <div
                                        key={item.id}
                                        className="rounded-2xl border border-slate-200 p-4 dark:border-white/10"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                                                {item.image ? (
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <span className="text-xs text-slate-400">
                                                        No image
                                                    </span>
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                                                    {item.name}
                                                </h3>

                                                {item.manufacturer && (
                                                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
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
                                                        ? formatPrice(
                                                              item.price,
                                                          )
                                                        : 'Price on request'}
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeFromCart(item.id)
                                                }
                                                className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                                                aria-label={`Remove ${item.name}`}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between">
                                            <div className="flex items-center rounded-xl border border-slate-200 dark:border-white/10">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity - 1,
                                                        )
                                                    }
                                                    className="px-3 py-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                                                >
                                                    <Minus className="h-4 w-4" />
                                                </button>

                                                <span className="min-w-10 text-center text-sm font-medium text-slate-900 dark:text-white">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity + 1,
                                                        )
                                                    }
                                                    className="px-3 py-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </button>
                                            </div>

                                            <div className="text-right text-sm font-semibold text-slate-900 dark:text-white">
                                                {item.price !== null
                                                    ? formatPrice(
                                                          item.price *
                                                              item.quantity,
                                                      )
                                                    : '—'}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-slate-200 px-5 py-4 dark:border-white/10">
                            <div className="mb-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-600 dark:text-slate-400">
                                        Total
                                    </span>

                                    <span className="text-lg font-bold text-slate-900 dark:text-white">
                                        {canCheckout
                                            ? formatPrice(cartTotal)
                                            : 'Quotation required'}
                                    </span>
                                </div>

                                {!canCheckout && (
                                    <p className="mt-2 text-xs leading-5 text-amber-700 dark:text-amber-400">
                                        Final total will be confirmed after all
                                        unpriced items have been quoted.
                                    </p>
                                )}
                            </div>

                            <div className="space-y-3">
                                <Link
                                    href={requestQuoteHref}
                                    onClick={closeCart}
                                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition ${
                                        hasUnpricedItems
                                            ? 'bg-cyan-600 hover:bg-cyan-700'
                                            : 'bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600'
                                    }`}
                                >
                                    {user ? (
                                        <>
                                            <FileText className="h-4 w-4" />
                                            Request for Quote
                                        </>
                                    ) : (
                                        <>
                                            <LogIn className="h-4 w-4" />
                                            Sign in to Request Quote
                                        </>
                                    )}
                                </Link>

                                {canCheckout ? (
                                    <Link
                                        href={checkoutHref}
                                        onClick={closeCart}
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5"
                                    >
                                        {user ? (
                                            <>
                                                Proceed to Order
                                                <ArrowRight className="h-4 w-4" />
                                            </>
                                        ) : (
                                            <>
                                                <LogIn className="h-4 w-4" />
                                                Sign in to Checkout
                                            </>
                                        )}
                                    </Link>
                                ) : (
                                    <button
                                        type="button"
                                        disabled
                                        className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-400 dark:border-white/10 dark:bg-slate-900 dark:text-slate-500"
                                    >
                                        Checkout unavailable
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={clearCart}
                                    className="w-full rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900/40 dark:text-red-400 dark:hover:bg-red-950/30"
                                >
                                    Clear Cart
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
}
