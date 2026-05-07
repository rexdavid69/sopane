import { Head, Link } from '@inertiajs/react';
import { Package, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import AdminLayout from '@/layouts/admin/adminlayout';

interface OrderRow {
    id: number;
    number: string;
    status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled' | string;
    customer: string;
    email?: string | null;
    items_count: number;
    total: number;
    created_at?: string | null;
}

interface Props {
    orders: OrderRow[];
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

    if (value === 'processing') {
        return 'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-500/20';
    }

    if (value === 'completed') {
        return 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20';
    }

    if (value === 'cancelled') {
        return 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/20';
    }

    return 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700';
}

export default function AdminOrdersIndex({ orders }: Props) {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');

    const filteredOrders = useMemo(() => {
        return orders.filter((order) => {
            const matchesSearch =
                !search ||
                order.number.toLowerCase().includes(search.toLowerCase()) ||
                order.customer.toLowerCase().includes(search.toLowerCase()) ||
                (order.email ?? '').toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                status === 'all' ? true : order.status === status;

            return matchesSearch && matchesStatus;
        });
    }, [orders, search, status]);

    return (
        <AdminLayout>
            <Head title="Orders" />

            <div className="space-y-6">
                {/* HEADER */}
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">
                            Admin
                        </p>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Orders
                        </h1>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            Track and manage all completed quote orders.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {/* SEARCH */}
                        <div className="relative">
                            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search order, customer, email..."
                                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 shadow-sm outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                            />
                        </div>

                        {/* FILTER */}
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        >
                            <option value="all">All statuses</option>
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>

                {/* STATS */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard title="Total Orders" value={orders.length} />
                    <StatCard title="Pending" value={orders.filter(o => o.status === 'Pending').length} />
                    <StatCard title="Processing" value={orders.filter(o => o.status === 'Processing').length} />
                    <StatCard title="Completed" value={orders.filter(o => o.status === 'Completed').length} />
                </div>

                {/* TABLE */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
                    {filteredOrders.length ? (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                                <thead className="bg-slate-50 dark:bg-slate-900/60">
                                    <tr>
                                        <th className="px-6 py-4">Order</th>
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Items</th>
                                        <th className="px-6 py-4">Total</th>
                                        <th className="px-6 py-4">Created</th>
                                        <th className="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {filteredOrders.map((order) => (
                                        <tr key={order.id}>
                                            <td className="px-6 py-4 font-semibold">
                                                {order.number}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div>{order.customer}</div>
                                                <div className="text-sm text-slate-500">
                                                    {order.email}
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs ${statusClasses(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                {order.items_count}
                                            </td>

                                            <td className="px-6 py-4 font-medium">
                                                {formatCurrency(order.total)}
                                            </td>

                                            <td className="px-6 py-4">
                                                {formatDate(order.created_at)}
                                            </td>

                                            <td className="px-6 py-4 text-right">
                                                <Link
                                                    href={`/admin/orders/${order.id}`}
                                                    className="inline-flex items-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-cyan-600 dark:hover:bg-cyan-500"
                                                >
                                                    Open
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <EmptyState />
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}

/* REUSABLE COMPONENTS */

function StatCard({ title, value }: { title: string; value: number }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <p className="text-sm text-slate-500">{title}</p>
            <p className="mt-2 text-3xl font-bold">{value}</p>
        </div>
    );
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-900">
                <Package className="h-8 w-8 text-slate-500" />
            </div>
            <h2 className="mt-4 text-lg font-semibold">No orders found</h2>
            <p className="mt-2 text-sm text-slate-500">
                Orders will appear here after checkout.
            </p>
        </div>
    );
}