import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import AdminLayout from '@/layouts/admin/adminlayout';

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
    status:
        | 'pending'
        | 'under_review'
        | 'quoted'
        | 'rejected'
        | 'converted'
        | string;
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
    user?: {
        id: number;
        name: string;
        email: string;
        phone?: string | null;
        company_name?: string | null;
    } | null;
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
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 2,
    }).format(value ?? 0);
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

    if (value === 'pending') {
        return 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/20';
    }

    if (value === 'under_review') {
        return 'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-500/20';
    }

    if (value === 'quoted') {
        return 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20';
    }

    if (value === 'rejected') {
        return 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/20';
    }

    if (value === 'converted') {
        return 'bg-violet-50 text-violet-700 ring-1 ring-inset ring-violet-200 dark:bg-violet-500/10 dark:text-violet-300 dark:ring-violet-500/20';
    }

    return 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700';
}

export default function AdminRequestShow({ requestQuote }: Props) {
    const form = useForm({
        status: requestQuote.status,
        admin_notes: requestQuote.admin_notes ?? '',
        discount: requestQuote.discount ?? 0,
        tax: requestQuote.tax ?? 0,
        expires_at: requestQuote.expires_at
            ? requestQuote.expires_at.slice(0, 16)
            : '',
        items: requestQuote.items.map((item) => ({
            id: item.id,
            admin_unit_price: item.admin_unit_price ?? '',
            admin_notes: item.admin_notes ?? '',
        })),
    });

    const computedSubtotal = form.data.items.reduce((sum, item, index) => {
        const unitPrice = Number(item.admin_unit_price || 0);
        const quantity = requestQuote.items[index]?.quantity ?? 0;

        return sum + unitPrice * quantity;
    }, 0);

    const computedTotal =
        computedSubtotal -
        Number(form.data.discount || 0) +
        Number(form.data.tax || 0);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        form.patch(`/admin/requests/${requestQuote.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout>
            <Head title={`Request ${requestQuote.reference}`} />

            <div className="space-y-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                        <Link
                            href="/admin/requests"
                            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to requests
                        </Link>

                        <div className="mt-3 flex flex-wrap items-center gap-3">
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                {requestQuote.reference}
                            </h1>
                            <span
                                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClasses(
                                    requestQuote.status,
                                )}`}
                            >
                                {requestQuote.status.replace('_', ' ')}
                            </span>
                        </div>

                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            Submitted {formatDate(requestQuote.created_at)}
                        </p>
                    </div>

                    <button
                        type="submit"
                        form="quote-request-form"
                        disabled={form.processing}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-cyan-600 dark:hover:bg-cyan-500"
                    >
                        <Save className="h-4 w-4" />
                        {form.processing ? 'Saving...' : 'Save Request'}
                    </button>
                </div>

                <div className="grid gap-6 xl:grid-cols-3">
                    <div className="space-y-6 xl:col-span-2">
                        <form id="quote-request-form" onSubmit={submit} className="space-y-6">
                            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
                                <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
                                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                        Quote Items
                                    </h2>
                                </div>

                                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {requestQuote.items.map((item, index) => (
                                        <div
                                            key={item.id}
                                            className="grid gap-6 px-6 py-6 lg:grid-cols-[1.2fr_120px_160px_160px]"
                                        >
                                            <div>
                                                <h3 className="font-semibold text-slate-900 dark:text-white">
                                                    {item.product_name_snapshot}
                                                </h3>

                                                <div className="mt-2 space-y-1 text-sm text-slate-500 dark:text-slate-400">
                                                    <p>
                                                        SKU:{' '}
                                                        {item.sku_snapshot ||
                                                            '—'}
                                                    </p>
                                                    <p>
                                                        Quantity:{' '}
                                                        {item.quantity}
                                                    </p>
                                                    <p>
                                                        Snapshot Price:{' '}
                                                        {item.unit_price_snapshot !==
                                                        null
                                                            ? formatCurrency(
                                                                  item.unit_price_snapshot,
                                                              )
                                                            : '—'}
                                                    </p>
                                                </div>

                                                {item.customer_notes ? (
                                                    <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                                                        <span className="font-medium text-slate-900 dark:text-white">
                                                            Customer note:
                                                        </span>{' '}
                                                        {item.customer_notes}
                                                    </div>
                                                ) : null}
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                                                    Unit Price
                                                </label>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={
                                                        form.data.items[index]
                                                            .admin_unit_price
                                                    }
                                                    onChange={(e) => {
                                                        const items = [
                                                            ...form.data.items,
                                                        ];
                                                        items[
                                                            index
                                                        ].admin_unit_price =
                                                            e.target.value;
                                                        form.setData(
                                                            'items',
                                                            items,
                                                        );
                                                    }}
                                                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                                                    Line Total
                                                </label>
                                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white">
                                                    {formatCurrency(
                                                        (Number(
                                                            form.data.items[
                                                                index
                                                            ]
                                                                .admin_unit_price ||
                                                                0,
                                                        ) || 0) * item.quantity,
                                                    )}
                                                </div>
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                                                    Admin Note
                                                </label>
                                                <textarea
                                                    rows={3}
                                                    value={
                                                        form.data.items[index]
                                                            .admin_notes
                                                    }
                                                    onChange={(e) => {
                                                        const items = [
                                                            ...form.data.items,
                                                        ];
                                                        items[
                                                            index
                                                        ].admin_notes =
                                                            e.target.value;
                                                        form.setData(
                                                            'items',
                                                            items,
                                                        );
                                                    }}
                                                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                    Quote Controls
                                </h2>

                                <div className="mt-5 grid gap-5 md:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Status
                                        </label>
                                        <select
                                            value={form.data.status}
                                            onChange={(e) =>
                                                form.setData(
                                                    'status',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm transition outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                        >
                                            <option value="pending">
                                                Pending
                                            </option>
                                            <option value="under_review">
                                                Under review
                                            </option>
                                            <option value="quoted">
                                                Quoted
                                            </option>
                                            <option value="rejected">
                                                Rejected
                                            </option>
                                            <option value="converted">
                                                Converted
                                            </option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Expires At
                                        </label>
                                        <input
                                            type="datetime-local"
                                            value={form.data.expires_at}
                                            onChange={(e) =>
                                                form.setData(
                                                    'expires_at',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm transition outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Discount
                                        </label>
                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={form.data.discount}
                                            onChange={(e) =>
                                                form.setData(
                                                    'discount',
                                                    e.target.value === ''
                                                        ? 0
                                                        : Number(
                                                              e.target.value,
                                                          ),
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm transition outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Tax
                                        </label>
                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={form.data.tax}
                                            onChange={(e) =>
                                                form.setData(
                                                    'tax',
                                                    e.target.value === ''
                                                        ? 0
                                                        : Number(
                                                              e.target.value,
                                                          ),
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm transition outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                        />
                                    </div>
                                </div>

                                <div className="mt-5">
                                    <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Admin Notes
                                    </label>
                                    <textarea
                                        rows={5}
                                        value={form.data.admin_notes}
                                        onChange={(e) =>
                                            form.setData(
                                                'admin_notes',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm transition outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                    />
                                </div>

                                {form.errors.items ? (
                                    <p className="mt-3 text-sm text-rose-600">
                                        {form.errors.items}
                                    </p>
                                ) : null}
                            </div>
                        </form>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Customer
                            </h2>

                            <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                                <p>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        Name:
                                    </span>{' '}
                                    {requestQuote.full_name}
                                </p>
                                <p>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        Email:
                                    </span>{' '}
                                    {requestQuote.email}
                                </p>
                                <p>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        Phone:
                                    </span>{' '}
                                    {requestQuote.phone || '—'}
                                </p>
                                <p>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        Company:
                                    </span>{' '}
                                    {requestQuote.user?.company_name || '—'}
                                </p>
                                <p>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        Address:
                                    </span>{' '}
                                    {requestQuote.address || '—'}
                                </p>
                                <p>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        City / State:
                                    </span>{' '}
                                    {[requestQuote.city, requestQuote.state]
                                        .filter(Boolean)
                                        .join(', ') || '—'}
                                </p>
                                <p>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        Country:
                                    </span>{' '}
                                    {requestQuote.country || '—'}
                                </p>
                            </div>

                            {requestQuote.notes ? (
                                <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        Customer note:
                                    </span>{' '}
                                    {requestQuote.notes}
                                </div>
                            ) : null}
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Summary
                            </h2>

                            <div className="mt-4 space-y-3 text-sm">
                                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                                    <span>Subtotal</span>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        {formatCurrency(computedSubtotal)}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                                    <span>Discount</span>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        {formatCurrency(
                                            Number(form.data.discount || 0),
                                        )}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                                    <span>Tax</span>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        {formatCurrency(
                                            Number(form.data.tax || 0),
                                        )}
                                    </span>
                                </div>

                                <div className="border-t border-slate-200 pt-3 dark:border-slate-800" />

                                <div className="flex items-center justify-between text-base font-semibold text-slate-900 dark:text-white">
                                    <span>Total</span>
                                    <span>{formatCurrency(computedTotal)}</span>
                                </div>
                            </div>

                            <div className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
                                <p>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        Reviewed At:
                                    </span>{' '}
                                    {formatDate(requestQuote.reviewed_at)}
                                </p>
                                <p>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        Quoted At:
                                    </span>{' '}
                                    {formatDate(requestQuote.quoted_at)}
                                </p>
                                <p>
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        Expires At:
                                    </span>{' '}
                                    {formatDate(requestQuote.expires_at)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
