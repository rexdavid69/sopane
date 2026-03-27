import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Eye,
    Filter,
    FolderOpen,
    Package,
    Search,
    Truck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import UserLayout from '@/layouts/frontend/userlayout';

type OrderStatus =
    | 'Confirmed'
    | 'Processing'
    | 'Ready'
    | 'Shipped'
    | 'Delivered'
    | 'Completed';

interface OrderItem {
    id: string;
    reference: string;
    quoteReference: string;
    title: string;
    date: string;
    amount: string;
    status: OrderStatus;
    deliveryStatus: string;
    note: string;
}

const orders: OrderItem[] = [
    {
        id: '1',
        reference: 'O-889',
        quoteReference: 'Q-2009',
        title: 'Bridge communication systems order',
        date: 'Mar 13, 2026',
        amount: '$21,600',
        status: 'Processing',
        deliveryStatus: 'Preparing for dispatch',
        note: 'Order confirmed and currently in fulfillment.',
    },
    {
        id: '2',
        reference: 'O-884',
        quoteReference: 'Q-1999',
        title: 'Fleet terminal hardware supply',
        date: 'Mar 07, 2026',
        amount: '$14,250',
        status: 'Shipped',
        deliveryStatus: 'In transit',
        note: 'Shipment is on the way to the delivery location.',
    },
    {
        id: '3',
        reference: 'O-876',
        quoteReference: 'Q-1988',
        title: 'VSAT installation materials',
        date: 'Feb 28, 2026',
        amount: '$6,800',
        status: 'Ready',
        deliveryStatus: 'Ready for collection',
        note: 'Order has been prepared and is ready.',
    },
    {
        id: '4',
        reference: 'O-861',
        quoteReference: 'Q-1974',
        title: 'Portable terminal supply order',
        date: 'Feb 18, 2026',
        amount: '$4,200',
        status: 'Delivered',
        deliveryStatus: 'Delivered successfully',
        note: 'Delivery completed and acknowledged.',
    },
    {
        id: '5',
        reference: 'O-850',
        quoteReference: 'Q-1960',
        title: 'Remote support service package',
        date: 'Feb 05, 2026',
        amount: '$1,950',
        status: 'Completed',
        deliveryStatus: 'Service completed',
        note: 'Order fully completed and closed.',
    },
];

function getStatusClasses(status: OrderStatus) {
    switch (status) {
        case 'Confirmed':
            return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/30 dark:text-cyan-300';
        case 'Processing':
            return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300';
        case 'Ready':
            return 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300';
        case 'Shipped':
            return 'bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300';
        case 'Delivered':
            return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300';
        case 'Completed':
            return 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300';
        default:
            return 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300';
    }
}

function StatCard({
    label,
    value,
    description,
}: {
    label: string;
    value: string;
    description: string;
}) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {label}
            </p>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {value}
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {description}
            </p>
        </div>
    );
}

export default function OrdersIndex() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');

    const filteredOrders = useMemo(() => {
        return orders.filter((order) => {
            const matchesSearch =
                order.title.toLowerCase().includes(search.toLowerCase()) ||
                order.reference.toLowerCase().includes(search.toLowerCase()) ||
                order.quoteReference.toLowerCase().includes(search.toLowerCase()) ||
                order.amount.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === 'All' || order.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter]);

    const activeCount = orders.filter(
        (order) =>
            order.status === 'Confirmed' ||
            order.status === 'Processing' ||
            order.status === 'Ready' ||
            order.status === 'Shipped',
    ).length;

    const shippedCount = orders.filter(
        (order) => order.status === 'Shipped',
    ).length;

    const deliveredCount = orders.filter(
        (order) =>
            order.status === 'Delivered' || order.status === 'Completed',
    ).length;

    return (
        <UserLayout title="My Orders">
            <div className="space-y-6">
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                                Orders
                            </p>
                            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                                Track your confirmed orders
                            </h1>
                            <p className="mt-3 text-sm leading-6 text-slate-300 md:text-base">
                                Monitor confirmed purchases, follow fulfillment
                                progress, and check delivery status from one place.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/dashboard/quotes"
                                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
                            >
                                <FolderOpen className="h-4 w-4" />
                                View Quotes
                            </Link>

                            <Link
                                href="/dashboard/documents"
                                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                Open Documents
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <StatCard
                        label="Active Orders"
                        value={String(activeCount).padStart(2, '0')}
                        description="Orders currently moving through fulfillment."
                    />
                    <StatCard
                        label="In Transit"
                        value={String(shippedCount).padStart(2, '0')}
                        description="Orders that have shipped and are on the way."
                    />
                    <StatCard
                        label="Delivered / Completed"
                        value={String(deliveredCount).padStart(2, '0')}
                        description="Orders successfully delivered or completed."
                    />
                </section>

                <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Order List
                            </h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Search and review all confirmed orders linked to
                                your account.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="relative min-w-60">
                                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search orders..."
                                    className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                />
                            </div>

                            <div className="relative">
                                <Filter className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <select
                                    value={statusFilter}
                                    onChange={(e) =>
                                        setStatusFilter(
                                            e.target.value as 'All' | OrderStatus,
                                        )
                                    }
                                    className="min-w-50 appearance-none rounded-2xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                >
                                    <option value="All">All statuses</option>
                                    <option value="Confirmed">Confirmed</option>
                                    <option value="Processing">Processing</option>
                                    <option value="Ready">Ready</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 hidden overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 lg:block">
                        <div className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_0.9fr_1fr_1fr_0.7fr] gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                            <div>Order</div>
                            <div>Order Ref</div>
                            <div>Quote Ref</div>
                            <div>Date</div>
                            <div>Amount</div>
                            <div>Status</div>
                            <div>Delivery</div>
                            <div>Action</div>
                        </div>

                        <div className="divide-y divide-slate-200 dark:divide-white/10">
                            {filteredOrders.length > 0 ? (
                                filteredOrders.map((order) => (
                                    <div
                                        key={order.id}
                                        className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_0.9fr_1fr_1fr_0.7fr] gap-4 px-5 py-5"
                                    >
                                        <div>
                                            <p className="font-semibold text-slate-900 dark:text-white">
                                                {order.title}
                                            </p>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                {order.note}
                                            </p>
                                        </div>

                                        <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                            {order.reference}
                                        </div>

                                        <div className="text-sm text-slate-600 dark:text-slate-300">
                                            {order.quoteReference}
                                        </div>

                                        <div className="text-sm text-slate-600 dark:text-slate-300">
                                            {order.date}
                                        </div>

                                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                                            {order.amount}
                                        </div>

                                        <div>
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                                                    order.status,
                                                )}`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>

                                        <div className="text-sm text-slate-600 dark:text-slate-300">
                                            {order.deliveryStatus}
                                        </div>

                                        <div>
                                            <Link
                                                href={`/dashboard/orders/${order.reference}`}
                                                className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                                            >
                                                <Eye className="h-4 w-4" />
                                                View
                                            </Link>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="px-5 py-12 text-center">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                        No orders match your current search or filter.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 space-y-4 lg:hidden">
                        {filteredOrders.length > 0 ? (
                            filteredOrders.map((order) => (
                                <div
                                    key={order.id}
                                    className="rounded-2xl border border-slate-200 p-4 dark:border-white/10"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="font-semibold text-slate-900 dark:text-white">
                                                {order.title}
                                            </p>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                {order.reference}
                                            </p>
                                        </div>

                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                                                order.status,
                                            )}`}
                                        >
                                            {order.status}
                                        </span>
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                                        <div>
                                            <p className="text-slate-400">Quote Ref</p>
                                            <p className="font-medium text-slate-700 dark:text-slate-200">
                                                {order.quoteReference}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400">Date</p>
                                            <p className="font-medium text-slate-700 dark:text-slate-200">
                                                {order.date}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400">Amount</p>
                                            <p className="font-medium text-slate-900 dark:text-white">
                                                {order.amount}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400">Delivery</p>
                                            <p className="font-medium text-slate-700 dark:text-slate-200">
                                                {order.deliveryStatus}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            {order.note}
                                        </p>
                                    </div>

                                    <div className="mt-4">
                                        <Link
                                            href={`/dashboard/orders/${order.reference}`}
                                            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                                        >
                                            <Eye className="h-4 w-4" />
                                            View Order
                                        </Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-white/10">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    No orders match your current search or filter.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 dark:bg-cyan-950/30 dark:text-cyan-300">
                                <Package className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                    Order Guidance
                                </h2>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Follow fulfillment closely and keep delivery
                                    details up to date.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 grid gap-3">
                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                    Review linked quote references
                                </p>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Each confirmed order usually maps back to an
                                    approved quotation for easier traceability.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                    Watch delivery milestones
                                </p>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Check the delivery field regularly for dispatch,
                                    transit, and completion updates.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-300">
                                <Truck className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                    Current Highlights
                                </h2>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Orders that may need your attention soon.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 space-y-3">
                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <div className="flex items-start gap-3">
                                    <Truck className="mt-0.5 h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                            O-884 is in transit
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                            Track delivery progress and prepare for
                                            receipt at destination.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                            O-876 is ready
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                            Fulfillment is complete and the order is
                                            ready for the next step.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link
                            href="/dashboard/documents"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                        >
                            View related documents
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </section>
            </div>
        </UserLayout>
    );
}