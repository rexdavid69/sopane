import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import UserLayout from '@/layouts/frontend/userlayout';

interface RequestItem {
    id: number;
    product_id: number | null;
    product_name_snapshot: string;
    sku_snapshot?: string | null;
    quantity: number;
    unit_price_snapshot: number | null;
    line_total_snapshot: number | null;
    admin_unit_price: number | null;
    admin_line_total: number | null;
    customer_notes?: string | null;
    admin_notes?: string | null;
    product?: {
        id: number;
        name: string;
        image?: string | null;
    } | null;
}

interface RequestQuote {
    id: number;
    reference: string;
    status: string;
    full_name: string;
    email: string;
    phone?: string | null;
    address?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
    notes?: string | null;
    admin_notes?: string | null;
    subtotal: number | null;
    discount: number | null;
    tax: number | null;
    total: number | null;
    reviewed_at?: string | null;
    quoted_at?: string | null;
    expires_at?: string | null;
    created_at?: string | null;
    reviewer?: {
        id: number;
        name: string;
        email: string;
    } | null;
    items: RequestItem[];
}

interface Props {
    requestQuote: RequestQuote;
}

function formatCurrency(value: number | null) {
    if (value === null) return '—';

    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 2,
    }).format(value);
}

function formatDate(value?: string | null) {
    if (!value) return '—';

    return new Date(value).toLocaleString('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short',
    });
}

function formatStatusLabel(status: string) {
    return status.replaceAll('_', ' ');
}

function getStatusClasses(status: string) {
    switch (status) {
        case 'pending':
            return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/30 dark:text-cyan-300';
        case 'under_review':
            return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300';
        case 'quoted':
            return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300';
        case 'rejected':
            return 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300';
        case 'converted':
            return 'bg-violet-50 text-violet-700 dark:bg-violet-950/30 dark:text-violet-300';
        default:
            return 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300';
    }
}

export default function RequestShow({ requestQuote }: Props) {

const acceptQuote = () => {
    router.post(`/dashboard/requests/${requestQuote.id}/accept`, {}, {
        onSuccess: () => {
            // Updated to match the web.php route: /dashboard/quotes/{id}/checkout
            router.visit(`/dashboard/quotes/${requestQuote.id}/checkout`);
        }
    });
};
const rejectQuote = () => {
    router.post(`/dashboard/quotes/${requestQuote.id}/decline`, {}, {
        onSuccess: () => {
            router.visit('/dashboard/requests');
        }
    });
};
    return (
        <UserLayout title="Request Details">
            <Head title={requestQuote.reference} />

            <div className="space-y-6">
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <Link
                        href="/dashboard/requests"
                        className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Requests
                    </Link>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                            {requestQuote.reference}
                        </h1>

                        <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClasses(
                                requestQuote.status,
                            )}`}
                        >
                            {formatStatusLabel(requestQuote.status)}
                        </span>
                    </div>

                    <p className="mt-3 text-sm text-slate-300">
                        Submitted {formatDate(requestQuote.created_at)}
                    </p>
                </section>

                <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                    <div className="space-y-6">
                        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Requested Items
                            </h2>

                            <div className="mt-5 space-y-4">
                                {requestQuote.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="rounded-2xl border border-slate-200 p-4 dark:border-white/10"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <p className="font-semibold text-slate-900 dark:text-white">
                                                    {item.product_name_snapshot}
                                                </p>
                                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                    SKU: {item.sku_snapshot || '—'}
                                                </p>
                                            </div>

                                            <div className="text-right text-sm text-slate-500 dark:text-slate-400">
                                                Qty: {item.quantity}
                                            </div>
                                        </div>

                                        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                                            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                                <p className="text-xs uppercase tracking-wide text-slate-400">
                                                    Snapshot Price
                                                </p>
                                                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                                                    {formatCurrency(item.unit_price_snapshot)}
                                                </p>
                                            </div>

                                            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                                <p className="text-xs uppercase tracking-wide text-slate-400">
                                                    Snapshot Total
                                                </p>
                                                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                                                    {formatCurrency(item.line_total_snapshot)}
                                                </p>
                                            </div>

                                            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                                <p className="text-xs uppercase tracking-wide text-slate-400">
                                                    Quoted Unit Price
                                                </p>
                                                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                                                    {formatCurrency(item.admin_unit_price)}
                                                </p>
                                            </div>

                                            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                                <p className="text-xs uppercase tracking-wide text-slate-400">
                                                    Quoted Line Total
                                                </p>
                                                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                                                    {formatCurrency(item.admin_line_total)}
                                                </p>
                                            </div>
                                        </div>

                                        {item.customer_notes && (
                                            <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm text-slate-600 dark:bg-white/5 dark:text-slate-300">
                                                <strong>Your note:</strong> {item.customer_notes}
                                            </div>
                                        )}

                                        {item.admin_notes && (
                                            <div className="mt-3 rounded-2xl bg-cyan-50 p-3 text-sm text-cyan-800 dark:bg-cyan-950/30 dark:text-cyan-200">
                                                <strong>Admin note:</strong> {item.admin_notes}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <div className="space-y-6">
                        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Summary
                            </h2>

                            <div className="mt-5 space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>{formatCurrency(requestQuote.subtotal)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Discount</span>
                                    <span>{formatCurrency(requestQuote.discount)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax</span>
                                    <span>{formatCurrency(requestQuote.tax)}</span>
                                </div>

                                <div className="border-t pt-3" />

                                <div className="flex justify-between font-semibold">
                                    <span>Total</span>
                                    <span>{formatCurrency(requestQuote.total)}</span>
                                </div>
                            </div>

                            {/* ✅ ACTION BUTTONS */}
                            {requestQuote.status === 'quoted' && (
                                <div className="mt-6 space-y-3">
                                    <button
                                        onClick={acceptQuote}
                                        className="w-full rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                                    >
                                        Accept Quote & Continue
                                    </button>

                                    <button
                                        onClick={rejectQuote}
                                        className="w-full rounded-xl border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                                    >
                                        Reject Quote
                                    </button>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </div>
        </UserLayout>
    );
}
