import { Head, router, usePage } from '@inertiajs/react';
import UserLayout from '@/layouts/frontend/userlayout';
import { CreditCard, Banknote, Package } from 'lucide-react';
import { useState } from 'react';

export default function CheckoutIndex() {
    const { cartItems, total, auth } = usePage<any>().props;

    const [method, setMethod] = useState<'paystack' | 'bank_transfer'>('paystack');
    const [processing, setProcessing] = useState(false);

    const format = (value: number) =>
        new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
        }).format(value);

    const payWithPaystack = () => {
        setProcessing(true);

        const handler = (window as any).PaystackPop.setup({
            key: import.meta.env.VITE_PAYSTACK_KEY,
            email: auth.user.email,
            amount: total * 100,
            currency: 'NGN',
            callback: (response: any) => {
                router.post('/dashboard/checkout', {
                    payment_method: 'paystack',
                    reference: response.reference,
                });
            },
            onClose: () => setProcessing(false),
        });

        handler.openIframe();
    };

    const bankTransfer = () => {
        router.post('/dashboard/checkout', {
            payment_method: 'bank_transfer',
        });
    };

    return (
        <UserLayout>
            <Head title="Checkout" />

            <div className="mx-auto max-w-5xl space-y-8 py-10">

                {/* HEADER */}
                <div className="rounded-3xl bg-slate-900 p-6 text-white">
                    <h1 className="text-2xl font-bold">Checkout</h1>
                    <p className="text-sm text-slate-300">
                        Complete your order securely
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">

                    {/* ITEMS */}
                    <div className="rounded-2xl border bg-white p-6">
                        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                            <Package className="h-5 w-5" />
                            Order Items
                        </h2>

                        <div className="space-y-4">
                            {cartItems.map((item: any) => (
                                <div
                                    key={item.id}
                                    className="flex justify-between border-b pb-3 text-sm"
                                >
                                    <div>
                                        <p className="font-medium">{item.product.name}</p>
                                        <p className="text-xs text-gray-500">
                                            Qty: {item.quantity}
                                        </p>
                                    </div>

                                    <span className="font-semibold">
                                        {format(item.product.price * item.quantity)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* PAYMENT */}
                    <div className="rounded-2xl border bg-white p-6">
                        <h2 className="mb-4 text-lg font-semibold">
                            Payment Method
                        </h2>

                        <p className="mb-4 text-sm text-gray-500">
                            Total: <strong>{format(total)}</strong>
                        </p>

                        <div className="space-y-3">
                            <label className="flex cursor-pointer items-center gap-2">
                                <input
                                    type="radio"
                                    checked={method === 'paystack'}
                                    onChange={() => setMethod('paystack')}
                                />
                                <span>Paystack</span>
                            </label>

                            <label className="flex cursor-pointer items-center gap-2">
                                <input
                                    type="radio"
                                    checked={method === 'bank_transfer'}
                                    onChange={() => setMethod('bank_transfer')}
                                />
                                <span>Bank Transfer</span>
                            </label>
                        </div>

                        {/* ACTIONS */}
                        <div className="mt-6 space-y-3">
                            {method === 'paystack' && (
                                <button
                                    onClick={payWithPaystack}
                                    disabled={processing}
                                    className="w-full rounded-xl bg-green-600 py-3 text-white"
                                >
                                    <CreditCard className="mr-2 inline h-4 w-4" />
                                    Pay Now
                                </button>
                            )}

                            {method === 'bank_transfer' && (
                                <>
                                    <div className="rounded-xl bg-gray-50 p-4 text-sm">
                                        Bank: GTBank <br />
                                        Account: Sopane Global <br />
                                        1234567890
                                    </div>

                                    <button
                                        onClick={bankTransfer}
                                        className="w-full rounded-xl bg-slate-900 py-3 text-white"
                                    >
                                        <Banknote className="mr-2 inline h-4 w-4" />
                                        Confirm Bank Transfer
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </UserLayout>
    );
}