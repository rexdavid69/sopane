import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import AdminLayout from '@/layouts/admin/adminlayout';

interface OrderItem {
    id: number;
    product_name: string;
    quantity: number;
    price: number;
    total: number;
}

interface Order {
    id: number;
    number: string;
    status: string;

    payment_status?: string;
    payment_method?: string;
    payment_proof?: string | null;

    customer: string;
    email: string;
    phone?: string | null;
    address?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;

    total: number;
    created_at?: string | null;

    items: OrderItem[];
}

export default function AdminOrderShow({ order }: { order: Order }) {

    function updateStatus(status: string) {
        router.patch(`/admin/orders/${order.id}/status`, { status });
    }

    function approvePayment() {
        router.patch(`/admin/orders/${order.id}/payment/approve`);
    }

    function rejectPayment() {
        router.patch(`/admin/orders/${order.id}/payment/reject`);
    }

    function formatCurrency(value: number) {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
        }).format(value);
    }

    function formatDate(value?: string | null) {
        if (!value) return '—';

        return new Date(value).toLocaleString('en-NG', {
            dateStyle: 'medium',
            timeStyle: 'short',
        });
    }

    function statusClasses(status: string) {
        const value = status.toLowerCase();

        if (value === 'pending')
            return 'bg-amber-50 text-amber-700 ring-amber-200';
        if (value === 'processing')
            return 'bg-sky-50 text-sky-700 ring-sky-200';
        if (value === 'completed')
            return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
        if (value === 'cancelled')
            return 'bg-rose-50 text-rose-700 ring-rose-200';

        return 'bg-slate-100 text-slate-700 ring-slate-200';
    }

    return (
        <AdminLayout>
            <Head title={order.number} />

            <div className="space-y-6">

                {/* HEADER */}
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                        <Link
                            href="/admin/orders"
                            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to orders
                        </Link>

                        <div className="mt-3 flex items-center gap-3">
                            <h1 className="text-3xl font-bold">
                                {order.number}
                            </h1>

                            <span
                                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClasses(order.status)}`}
                            >
                                {order.status}
                            </span>
                        </div>

                        <p className="mt-2 text-sm text-slate-500">
                            Created {formatDate(order.created_at)}
                        </p>
                    </div>

                    {/* STATUS ACTIONS */}
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => updateStatus('Processing')}
                            className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white"
                        >
                            Processing
                        </button>

                        <button
                            onClick={() => updateStatus('Completed')}
                            className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
                        >
                            Completed
                        </button>

                        <button
                            onClick={() => updateStatus('Cancelled')}
                            className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white"
                        >
                            Cancel
                        </button>
                    </div>
                </div>

                {/* MAIN GRID */}
                <div className="grid gap-6 xl:grid-cols-3">

                    {/* LEFT */}
                    <div className="space-y-6 xl:col-span-2">

                        <div className="rounded-2xl border bg-white shadow-sm">
                            <div className="border-b px-6 py-4">
                                <h2 className="text-lg font-semibold">
                                    Order Items
                                </h2>
                            </div>

                            <div className="divide-y">
                                {order.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="grid gap-6 px-6 py-6 lg:grid-cols-[1.5fr_120px_150px]"
                                    >
                                        <div>
                                            <h3 className="font-semibold">
                                                {item.product_name}
                                            </h3>
                                            <p className="text-sm text-slate-500">
                                                Qty: {item.quantity}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-500">
                                                Price
                                            </p>
                                            <p className="font-medium">
                                                {formatCurrency(item.price)}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-500">
                                                Total
                                            </p>
                                            <p className="font-medium">
                                                {formatCurrency(item.total)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* PAYMENT PANEL */}
                    <div className="rounded-2xl border bg-white p-6 shadow-sm">

                        <h2 className="text-lg font-semibold">
                            Payment
                        </h2>

                        <div className="mt-4 space-y-2 text-sm">
                            <p>
                                <strong>Method:</strong>{' '}
                                {order.payment_method || '—'}
                            </p>

                            <p>
                                <strong>Status:</strong>{' '}
                                {order.payment_status || 'pending'}
                            </p>
                        </div>

                        {/* PAYMENT PROOF STATUS */}
                        <div className="mt-4">
                            {order.payment_proof ? (
                                <>
                                    <p className="text-sm font-medium text-emerald-600">
                                        Payment proof uploaded ✔
                                    </p>

                                    <img
                                        src={`/storage/${order.payment_proof}`}
                                        className="mt-3 max-h-48 rounded-xl border"
                                    />
                                </>
                            ) : (
                                <p className="text-sm text-rose-600">
                                    No payment proof uploaded
                                </p>
                            )}
                        </div>

                        {/* ADMIN ACTIONS */}
                        {order.payment_status !== 'paid' && (
                            <div className="mt-6 flex gap-2">
                                <button
                                    onClick={approvePayment}
                                    className="rounded-xl bg-emerald-600 px-4 py-2 text-white"
                                >
                                    Approve
                                </button>

                                <button
                                    onClick={rejectPayment}
                                    className="rounded-xl bg-rose-600 px-4 py-2 text-white"
                                >
                                    Reject
                                </button>
                            </div>
                        )}
                    </div>

                    {/* CUSTOMER */}
                    <div className="space-y-6">

                        <div className="rounded-2xl border bg-white p-6 shadow-sm">
                            <h2 className="text-lg font-semibold">
                                Customer
                            </h2>

                            <div className="mt-4 space-y-2 text-sm text-slate-600">
                                <p><strong>Name:</strong> {order.customer}</p>
                                <p><strong>Email:</strong> {order.email}</p>
                                <p><strong>Phone:</strong> {order.phone || '—'}</p>
                                <p><strong>Address:</strong> {order.address || '—'}</p>
                                <p>
                                    <strong>City / State:</strong>{' '}
                                    {[order.city, order.state].filter(Boolean).join(', ') || '—'}
                                </p>
                                <p><strong>Country:</strong> {order.country || '—'}</p>
                            </div>
                        </div>

                        <div className="rounded-2xl border bg-white p-6 shadow-sm">
                            <h2 className="text-lg font-semibold">
                                Summary
                            </h2>

                            <div className="mt-4 flex justify-between text-sm">
                                <span>Total</span>
                                <span className="font-semibold">
                                    {formatCurrency(order.total)}
                                </span>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </AdminLayout>
    );
}