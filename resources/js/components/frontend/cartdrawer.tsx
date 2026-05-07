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
import { useEffect, useRef } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useCart } from '@/context/cartcontext';

function formatPrice(price: number) {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
    }).format(price);
}

export default function CartDrawer() {
    const page = usePage<any>();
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

    const drawerRef = useRef<HTMLDivElement>(null);

    const requestQuoteHref = '/request-quote';
    const checkoutHref = '/dashboard/order/index';

    // ESC key close
    useEffect(() => {
        if (!isCartOpen) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeCart();
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isCartOpen]);

    // FIX: blur focus on close (prevents aria-hidden warning)
    const handleClose = () => {
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
        closeCart();
    };

    return (
        <>
            {/* BACKDROP */}
            <div
                className={`fixed inset-0 z-50 bg-black/50 transition-opacity ${
                    isCartOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
                onClick={handleClose}
            />

            {/* DRAWER */}
            <aside
                ref={drawerRef}
                className={`fixed top-0 right-0 z-50 flex h-full w-full max-w-md transform flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform duration-300 dark:border-white/10 dark:bg-slate-950 ${
                    isCartOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
                aria-hidden={!isCartOpen}
                inert={!isCartOpen ? true : undefined}
            >
                {/* HEADER */}
                <div className="flex items-center justify-between border-b px-5 py-4">
                    <div>
                        <h2 className="text-lg font-semibold">Your Cart</h2>
                        <p className="text-sm text-slate-500">
                            {cartCount} item{cartCount !== 1 && 's'}
                        </p>
                    </div>

                    <button onClick={handleClose}>
                        <X />
                    </button>
                </div>

                {/* EMPTY */}
                {cart.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center text-center p-6">
                        <ShoppingCart className="mb-3" />
                        <p>Your cart is empty</p>

                        <button
                            onClick={handleClose}
                            className="mt-4 bg-cyan-600 text-white px-4 py-2 rounded-lg"
                        >
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <>
                        {/* ITEMS */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {hasUnpricedItems && (
                                <div className="rounded-xl bg-amber-50 p-3 text-sm">
                                    <AlertCircle className="inline mr-2" />
                                    Some items require quotation
                                </div>
                            )}

                            {cart.map((item) => (
                                <div key={item.id} className="border rounded-xl p-3">
                                    <div className="flex gap-3">
                                        <div className="h-16 w-16 bg-slate-100 rounded" />

                                        <div className="flex-1">
                                            <p className="font-medium">{item.name}</p>
                                            <p className="text-sm text-slate-500">
                                                {item.price
                                                    ? formatPrice(item.price)
                                                    : 'Price on request'}
                                            </p>
                                        </div>

                                        <button onClick={() => removeFromCart(item.id)}>
                                            <Trash2 />
                                        </button>
                                    </div>

                                    <div className="mt-3 flex justify-between">
                                        <div className="flex items-center border rounded">
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.id, item.quantity - 1)
                                                }
                                            >
                                                <Minus />
                                            </button>

                                            <span className="px-3">{item.quantity}</span>

                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.id, item.quantity + 1)
                                                }
                                            >
                                                <Plus />
                                            </button>
                                        </div>

                                        <div>
                                            {item.price
                                                ? formatPrice(item.price * item.quantity)
                                                : '—'}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* FOOTER */}
                        <div className="border-t p-4 space-y-3">
                            <div className="flex justify-between">
                                <span>Total</span>
                                <span>
                                    {canCheckout
                                        ? formatPrice(cartTotal)
                                        : 'Quotation required'}
                                </span>
                            </div>

                            {/* RFQ */}
                            <Link
                                href={requestQuoteHref}
                                onClick={handleClose}
                                className="block text-center bg-cyan-600 text-white py-3 rounded-lg"
                            >
                                <FileText className="inline mr-2" />
                                Request Quote
                            </Link>

                            {/* CHECKOUT */}
                            {canCheckout ? (
                                <Link
                                    href={checkoutHref}
                                    onClick={handleClose}
                                    className="block text-center border py-3 rounded-lg"
                                >
                                    <ArrowRight className="inline mr-2" />
                                    Checkout
                                </Link>
                            ) : (
                                <button
                                    disabled
                                    className="w-full bg-slate-200 py-3 rounded-lg text-slate-500"
                                >
                                    Checkout unavailable
                                </button>
                            )}

                            <button
                                onClick={clearCart}
                                className="w-full text-red-500 text-sm"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
}