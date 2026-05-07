import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft, Package, Download } from 'lucide-react';
import { useState } from 'react';
import UserLayout from '@/layouts/frontend/userlayout';

export default function OrderShow({ order }: any) {
    const [method, setMethod] = useState<'paystack' | 'bank'>('paystack');

    const { data, setData, processing } = useForm({
        proof: null as File | null,
    });

    const formatCurrency = (value: string | number) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
        }).format(Number(value));
    };

    return (
        <UserLayout title={`Order #${order.id}`}>
            <Head title={`Order Details - #${order.id}`} />

            <div className="space-y-6">

                {/* HEADER */}
                <section className="rounded-4xl border bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white">
                    <Link
                        href="/dashboard/orders"
                        className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Orders
                    </Link>

                    <div className="mt-4 flex justify-between items-center">
                        <h1 className="text-3xl font-bold">
                            Order #{order.reference || order.id}
                        </h1>

                        <a
                            href={`/dashboard/orders/${order.id}/invoice`}
                            target="_blank"
                            className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm hover:bg-white/20"
                        >
                            <Download className="h-4 w-4" />
                            Invoice
                        </a>
                    </div>
                </section>

                <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">

                    {/* ITEMS */}
                    <section className="rounded-3xl border bg-white p-6">
                        <h2 className="mb-5 text-lg font-semibold">
                            Items Summary
                        </h2>

                        <div className="divide-y">
    {order.items?.length > 0 ? (
        order.items.map((item: any) => (
            <div key={item.id} className="flex justify-between py-4">
                <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100">
                        <Package className="h-6 w-6 text-slate-400" />
                    </div>

                    <div>
                        <p className="font-semibold">
                            {item.product_name || 'Product'}
                        </p>

                        <p className="text-sm text-slate-500">
                            Qty: {item.quantity}
                        </p>
                    </div>
                </div>

                <p className="font-bold">
                    {item.subtotal !== null && item.subtotal !== undefined
                        ? formatCurrency(item.subtotal)
                        : '₦0.00'}
                </p>
            </div>
        ))
    ) : (
        <p className="text-sm text-slate-500 py-4">
            No items found for this order.
        </p>
    )}
</div>
                    </section>

                    {/* RIGHT PANEL */}
                    <div className="space-y-6">

                        {/* PAYMENT STATUS */}
                        <section className="rounded-3xl border bg-white p-6">
                            <h2 className="mb-5 text-lg font-semibold">
                                Payment Status
                            </h2>

                            <p className="text-sm">
                                <strong>Status:</strong>{' '}
                                {order.payment_status || 'pending'}
                            </p>

                            {order.payment_status === 'paid' && (
                                <p className="mt-2 font-medium text-emerald-600">
                                    Payment confirmed
                                </p>
                            )}

                            {order.payment_status === 'proof_uploaded' && (
                                <p className="mt-2 font-medium text-amber-600">
                                    Waiting for admin approval
                                </p>
                            )}

                            <div className="mt-6 flex justify-between border-t pt-6">
                                <span className="font-bold">Total</span>
                                <span className="text-2xl font-black text-cyan-600">
                                    {formatCurrency(order.total)}
                                </span>
                            </div>
                        </section>

                        {/* PAYMENT METHOD */}
                        {order.payment_status !== 'paid' && (
                            <section className="rounded-3xl border bg-white p-6">
                                <h2 className="text-lg font-semibold mb-4">
                                    Select Payment Method
                                </h2>

                                <div className="space-y-3">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="radio"
                                            checked={method === 'paystack'}
                                            onChange={() => setMethod('paystack')}
                                        />
                                        <span>Paystack (Card / Transfer / USSD)</span>
                                    </label>

                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="radio"
                                            checked={method === 'bank'}
                                            onChange={() => setMethod('bank')}
                                        />
                                        <span>Bank Transfer</span>
                                    </label>
                                </div>

                                {/* PAYSTACK */}
                                {method === 'paystack' && (
                                    <button
                                        onClick={() => {
                                            window.location.href = `/dashboard/orders/${order.id}/pay`;
                                        }}
                                        className="mt-6 w-full rounded-xl bg-green-600 px-4 py-3 text-white font-semibold"
                                    >
                                        Pay Now with Paystack
                                    </button>
                                )}

                                {/* BANK TRANSFER */}
                                {method === 'bank' && (
                                    <div className="mt-6 space-y-4">
                                        <div className="rounded-xl bg-slate-50 p-4 text-sm">
                                            Bank: <strong>GTBank</strong>
                                            <br />
                                            Account Name: <strong>Sopane Global Ltd</strong>
                                            <br />
                                            Account Number: <strong>0123456789</strong>
                                        </div>

                                        <form
                                            onSubmit={(e) => {
                                                e.preventDefault();

                                                const formData = new FormData();
                                                if (data.proof) {
                                                    formData.append('proof', data.proof);
                                                }

                                                router.post(
                                                    `/dashboard/orders/${order.id}/payment-proof`,
                                                    formData,
                                                    { forceFormData: true }
                                                );
                                            }}
                                        >
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) =>
                                                    setData('proof', e.target.files?.[0] || null)
                                                }
                                            />

                                            <button
                                                disabled={
                                                    processing ||
                                                    order.payment_status === 'proof_uploaded'
                                                }
                                                className="mt-3 w-full rounded-xl bg-slate-900 px-4 py-2 text-white disabled:opacity-50"
                                            >
                                                {order.payment_status === 'proof_uploaded'
                                                    ? 'Proof Submitted'
                                                    : processing
                                                    ? 'Uploading...'
                                                    : 'Upload Proof'}
                                            </button>
                                        </form>
                                    </div>
                                )}
                            </section>
                        )}

                    </div>
                </div>
            </div>
        </UserLayout>
    );
}