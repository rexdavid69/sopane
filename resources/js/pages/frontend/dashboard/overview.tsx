import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ClipboardList,
    FileText,
    FolderOpen,
    Plus,
    ShoppingBag,
} from 'lucide-react';
import UserLayout from '@/layouts/frontend/userlayout';

interface Activity {
    title: string;
    description: string;
    time: string;
    status: 'info' | 'success' | 'warning';
}

interface Props {
    stats: {
        openRequests: number;
        pendingQuotes: number;
        activeOrders: number;
        documents: number;
    };

    activities: Activity[];
}

interface StatCardProps {
    title: string;
    value: string;
    note: string;
    icon: React.ElementType;
}

interface ActivityItemProps {
    title: string;
    description: string;
    time: string;
    status: 'info' | 'success' | 'warning';
}

function StatCard({ title, value, note, icon: Icon }: StatCardProps) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        {title}
                    </p>

                    <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {value}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                        {note}
                    </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 dark:bg-cyan-950/30 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                </div>
            </div>
        </div>
    );
}

function ActivityItem({
    title,
    description,
    time,
    status,
}: ActivityItemProps) {
    const dotClass =
        status === 'success'
            ? 'bg-emerald-500'
            : status === 'warning'
              ? 'bg-amber-500'
              : 'bg-cyan-500';

    return (
        <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-4 dark:border-white/10">
            <div className={`mt-1 h-2.5 w-2.5 rounded-full ${dotClass}`} />

            <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                            {title}
                        </h4>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            {description}
                        </p>
                    </div>

                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                        {time}
                    </span>
                </div>
            </div>
        </div>
    );
}

function QuickAction({
    href,
    title,
    description,
    icon: Icon,
}: {
    href: string;
    title: string;
    description: string;
    icon: React.ElementType;
}) {
    return (
        <Link
            href={href}
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-cyan-200 hover:bg-cyan-50/50 dark:border-white/10 dark:bg-slate-900 dark:hover:border-cyan-900 dark:hover:bg-cyan-950/10"
        >
            <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-white/5 dark:text-slate-200">
                    <Icon className="h-5 w-5" />
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {title}
                    </h4>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {description}
                    </p>
                </div>
            </div>

            <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-400" />
        </Link>
    );
}

export default function Overview({ stats, activities }: Props) {
    return (
        <UserLayout title="Overview">
            <div className="space-y-6">
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-cyan-950 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                                Sopane Global Portal
                            </p>

                            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                                Welcome back
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 md:text-base">
                                Track your requests, quotations, orders, and
                                business documents from one place.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <Link
                                href="/dashboard/requests"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
                            >
                                <Plus className="h-4 w-4" />
                                New Request
                            </Link>

                            <Link
                                href="/products"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                <ShoppingBag className="h-4 w-4" />
                                Browse Products
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                <FileText className="h-4 w-4" />
                                Contact Sopane
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        title="Open Requests"
                        value={stats.openRequests.toString()}
                        note="Requests currently being reviewed."
                        icon={ClipboardList}
                    />

                    <StatCard
                        title="Pending Quotes"
                        value={stats.pendingQuotes.toString()}
                        note="Quotes awaiting your attention."
                        icon={FileText}
                    />

                    <StatCard
                        title="Active Orders"
                        value={stats.activeOrders.toString()}
                        note="Orders in processing or delivery."
                        icon={FolderOpen}
                    />

                    <StatCard
                        title="Documents"
                        value={stats.documents.toString()}
                        note="Recent business files available."
                        icon={ShoppingBag}
                    />
                </section>

                <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                        <div className="mb-5 flex items-center justify-between gap-4">
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                    Recent Activity
                                </h2>

                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    A quick summary of your latest portal
                                    activity.
                                </p>
                            </div>

                            <Link
                                href="/dashboard/requests"
                                className="text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                            >
                                View all
                            </Link>
                        </div>

                        <div className="space-y-4">
                            {activities.length > 0 ? (
                                activities.map((activity, index) => (
                                    <ActivityItem
                                        key={index}
                                        title={activity.title}
                                        description={activity.description}
                                        time={activity.time}
                                        status={activity.status}
                                    />
                                ))
                            ) : (
                                <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center dark:border-white/10">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                        No recent activity found.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Action Required
                            </h2>

                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Items that may need your attention.
                            </p>

                            <div className="mt-5 space-y-3">
                                {stats.pendingQuotes > 0 && (
                                    <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                            Review pending quotations
                                        </p>

                                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                            You have pending quotations awaiting
                                            review.
                                        </p>
                                    </div>
                                )}

                                {stats.openRequests > 0 && (
                                    <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                            Open requests in progress
                                        </p>

                                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                            Some requests are still under
                                            processing.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Quick Actions
                            </h2>

                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Jump straight into the most common tasks.
                            </p>

                            <div className="mt-5 space-y-3">
                                <QuickAction
                                    href="/dashboard/requests"
                                    title="Create a new request"
                                    description="Start a new product or service request."
                                    icon={Plus}
                                />

                                <QuickAction
                                    href="/dashboard/quotes"
                                    title="Review quotations"
                                    description="Open your latest quotations and approvals."
                                    icon={FileText}
                                />

                                <QuickAction
                                    href="/dashboard/documents"
                                    title="Open documents"
                                    description="Access invoices, quotations, and business files."
                                    icon={FolderOpen}
                                />
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </UserLayout>
    );
}