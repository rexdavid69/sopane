import { Link } from '@inertiajs/react';
import SectionCard from './sectioncard';

interface OrderItem {
    id: number | string;
    number: string;
    customer: string;
    status: string;
    href?: string;
}

interface RecentOrdersProps {
    items: OrderItem[];
}

function statusClasses(status: string) {
    const value = status.toLowerCase();

    if (value.includes('pending')) {
        return 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/20';
    }

    if (
        value.includes('paid') ||
        value.includes('completed') ||
        value.includes('success')
    ) {
        return 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20';
    }

    if (
        value.includes('cancel') ||
        value.includes('failed') ||
        value.includes('declined')
    ) {
        return 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/20';
    }

    if (value.includes('ship') || value.includes('processing')) {
        return 'bg-cyan-50 text-cyan-700 ring-1 ring-inset ring-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-300 dark:ring-cyan-500/20';
    }

    return 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700';
}

export default function RecentOrders({ items }: RecentOrdersProps) {
    return (
        <SectionCard
            title="Recent Orders"
            description="Latest order activity across the platform."
            className="xl:col-span-6"
        >
            {items.length ? (
                <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
                    <div className="grid grid-cols-[1fr_1.4fr_1fr] gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
                        <span>Order</span>
                        <span>Customer</span>
                        <span>Status</span>
                    </div>

                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                        {items.map((order) => {
                            const row = (
                                <div className="grid grid-cols-[1fr_1.4fr_1fr] items-center gap-4 px-4 py-4 text-sm">
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        {order.number}
                                    </span>
                                    <span className="text-slate-500 dark:text-slate-400">
                                        {order.customer}
                                    </span>
                                    <span>
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses(order.status)}`}
                                        >
                                            {order.status}
                                        </span>
                                    </span>
                                </div>
                            );

                            return order.href ? (
                                <Link
                                    key={order.id}
                                    href={order.href}
                                    className="block transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
                                >
                                    {row}
                                </Link>
                            ) : (
                                <div key={order.id}>{row}</div>
                            );
                        })}
                    </div>
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 px-4 py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    No recent orders yet.
                </div>
            )}
        </SectionCard>
    );
}
