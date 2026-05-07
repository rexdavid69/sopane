import { Head, Link, usePage } from '@inertiajs/react';
import { Eye, FolderOpen, Search, ShoppingBag } from 'lucide-react';
import { useMemo, useState } from 'react';
import UserLayout from '@/layouts/frontend/userlayout';

interface OrderRow {
    id: number;
    reference: string;
    title: string;
    date: string;
    amount: number;
    status: string;
    items_count: number;
    payment_status: string;
}

interface Props {
    orders: OrderRow[];
    [key: string]: any;
}

function formatCurrency(value: number) {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 2,
    }).format(value);
}

function getStatusClasses(status: string) {
    const s = status.toLowerCase();
    if (s === 'confirmed')
        return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/30 dark:text-cyan-300';
    if (s === 'processing')
        return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300';
    if (s === 'shipped')
        return 'bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300';
    if (s === 'delivered')
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300';
    if (s === 'cancelled')
        return 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300';
    return 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300';
}

function getPaymentClasses(status: string) {
    const s = status.toLowerCase();
    if (s === 'paid')
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300';
    if (s === 'pending')
        return 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300';
    return 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300';
}

export default function OrdersIndex() {
    const { orders } = usePage<Props>().props;
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        return orders.filter(
            (o) =>
                o.title.toLowerCase().includes(search.toLowerCase()) ||
                o.reference.toLowerCase().includes(search.toLowerCase()),
        );
    }, [search, orders]);

    const activeCount = orders.filter((o) =>
        ['confirmed', 'processing', 'shipped'].includes(o.status.toLowerCase()),
    ).length;

    return (
        <UserLayout title="My Orders">
            <Head title="My Orders" />

            <div className="space-y-6">
                {/* Header */}
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-[0.25em] text-cyan-300 uppercase">
                                Orders
                            </p>
                            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                                Track confirmed purchases
                            </h1>
                            <p className="mt-3 text-sm text-slate-300">
                                View all your placed orders and their current
                                status.
                            </p>
                        </div>

                        <Link
                            href="/dashboard/quotes"
                            className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
                        >
                            <FolderOpen className="h-4 w-4" />
                            View Quotes
                        </Link>
                    </div>
                </section>

                {/* Stats */}
                <section className="grid grid-cols-2 gap-4 md:grid-cols-3">
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            Total Orders
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                            {String(orders.length).padStart(2, '0')}
                        </p>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            Active
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                            {String(activeCount).padStart(2, '0')}
                        </p>
                    </div>
                </section>

                {/* Search */}
                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by reference or title..."
                        className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm transition outline-none focus:border-cyan-400 dark:border-white/10 dark:bg-slate-900 dark:text-white"
                    />
                </div>

                {/* Desktop table */}
                <section className="hidden overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:block dark:border-white/10 dark:bg-slate-900">
                    <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_0.6fr] gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                        <div>Order</div>
                        <div>Reference</div>
                        <div>Date</div>
                        <div>Amount</div>
                        <div>Status</div>
                        <div>Action</div>
                    </div>

                    <div className="divide-y divide-slate-200 dark:divide-white/10">
                        {filtered.length > 0 ? (
                            filtered.map((order) => (
                                <div
                                    key={order.id}
                                    className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_0.6fr] items-center gap-4 px-5 py-5"
                                >
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white">
                                            {order.title}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                            {order.items_count} item(s)
                                        </p>
                                    </div>

                                    <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                        {order.reference}
                                    </div>

                                    <div className="text-sm text-slate-600 dark:text-slate-300">
                                        {order.date}
                                    </div>

                                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                                        {formatCurrency(order.amount)}
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <span
                                            className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClasses(order.status)}`}
                                        >
                                            {order.status}
                                        </span>
                                        <span
                                            className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold capitalize ${getPaymentClasses(order.payment_status)}`}
                                        >
                                            {order.payment_status}
                                        </span>
                                    </div>

                                    <div>
                                        <Link
                                            href={`/dashboard/orders/${order.id}`}
                                            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400"
                                        >
                                            <Eye className="h-4 w-4" />
                                            View
                                        </Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center gap-3 px-5 py-14 text-center">
                                <ShoppingBag className="h-10 w-10 text-slate-300 dark:text-slate-600" />
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    No orders found.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Mobile cards */}
                <section className="space-y-4 lg:hidden">
                    {filtered.length > 0 ? (
                        filtered.map((order) => (
                            <div
                                key={order.id}
                                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white">
                                            {order.title}
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                            {order.reference}
                                        </p>
                                    </div>

                                    <span
                                        className={`inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClasses(order.status)}`}
                                    >
                                        {order.status}
                                    </span>
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                                    <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                        <p className="text-xs text-slate-400">
                                            Amount
                                        </p>
                                        <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                                            {formatCurrency(order.amount)}
                                        </p>
                                    </div>

                                    <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                        <p className="text-xs text-slate-400">
                                            Date
                                        </p>
                                        <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                                            {order.date}
                                        </p>
                                    </div>

                                    <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                        <p className="text-xs text-slate-400">
                                            Items
                                        </p>
                                        <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                                            {order.items_count}
                                        </p>
                                    </div>

                                    <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                        <p className="text-xs text-slate-400">
                                            Payment
                                        </p>
                                        <span
                                            className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${getPaymentClasses(order.payment_status)}`}
                                        >
                                            {order.payment_status}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <Link
                                        href={`/dashboard/orders/${order.id}`}
                                        className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400"
                                    >
                                        <Eye className="h-4 w-4" />
                                        View Order Details
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-slate-300 p-10 text-center dark:border-white/10">
                            <ShoppingBag className="h-10 w-10 text-slate-300 dark:text-slate-600" />
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                No orders found.
                            </p>
                        </div>
                    )}
                </section>
            </div>
        </UserLayout>
    );
}
