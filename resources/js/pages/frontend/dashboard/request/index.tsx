import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    CircleAlert,
    ClipboardList,
    Eye,
    Filter,
    Plus,
    Search,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import UserLayout from '@/layouts/frontend/userlayout';

type RequestStatus =
    | 'Submitted'
    | 'Under Review'
    | 'Awaiting Info'
    | 'Converted to Quote'
    | 'Closed';

interface RequestItem {
    id: string;
    title: string;
    category: string;
    submittedAt: string;
    reference: string;
    status: RequestStatus;
    note: string;
}

const requests: RequestItem[] = [
    {
        id: '1',
        title: 'Fleet connectivity hardware request',
        category: 'Satellite Equipment',
        submittedAt: 'Mar 14, 2026',
        reference: 'REQ-1002',
        status: 'Awaiting Info',
        note: 'Additional vessel specifications requested.',
    },
    {
        id: '2',
        title: 'VSAT airtime pricing inquiry',
        category: 'Airtime & Service',
        submittedAt: 'Mar 11, 2026',
        reference: 'REQ-1001',
        status: 'Under Review',
        note: 'Commercial team is reviewing scope and usage profile.',
    },
    {
        id: '3',
        title: 'Bridge communication upgrade request',
        category: 'Integrated Solution',
        submittedAt: 'Mar 08, 2026',
        reference: 'REQ-0998',
        status: 'Converted to Quote',
        note: 'Moved forward to quotation stage.',
    },
    {
        id: '4',
        title: 'Portable terminal availability request',
        category: 'Product Inquiry',
        submittedAt: 'Mar 02, 2026',
        reference: 'REQ-0993',
        status: 'Submitted',
        note: 'Request received and queued for review.',
    },
    {
        id: '5',
        title: 'Remote support follow-up',
        category: 'Technical Support',
        submittedAt: 'Feb 26, 2026',
        reference: 'REQ-0989',
        status: 'Closed',
        note: 'Support case resolved and closed.',
    },
];

function getStatusClasses(status: RequestStatus) {
    switch (status) {
        case 'Submitted':
            return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/30 dark:text-cyan-300';
        case 'Under Review':
            return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300';
        case 'Awaiting Info':
            return 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300';
        case 'Converted to Quote':
            return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300';
        case 'Closed':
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

export default function RequestsIndex() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<'All' | RequestStatus>('All');

    const filteredRequests = useMemo(() => {
        return requests.filter((request) => {
            const matchesSearch =
                request.title.toLowerCase().includes(search.toLowerCase()) ||
                request.reference.toLowerCase().includes(search.toLowerCase()) ||
                request.category.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === 'All' || request.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter]);

    const openCount = requests.filter(
        (request) => request.status !== 'Closed',
    ).length;

    const awaitingInfoCount = requests.filter(
        (request) => request.status === 'Awaiting Info',
    ).length;

    const convertedCount = requests.filter(
        (request) => request.status === 'Converted to Quote',
    ).length;

    return (
        <UserLayout title="My Requests">
            <div className="space-y-6">
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                                Requests
                            </p>
                            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                                Manage your service and product requests
                            </h1>
                            <p className="mt-3 text-sm leading-6 text-slate-300 md:text-base">
                                Track submitted inquiries, review updates, and
                                follow requests as they move toward quotation or
                                completion.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/dashboard/requests/create"
                                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
                            >
                                <Plus className="h-4 w-4" />
                                New Request
                            </Link>

                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                Browse Products
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <StatCard
                        label="Open Requests"
                        value={String(openCount).padStart(2, '0')}
                        description="Requests currently active in the review flow."
                    />
                    <StatCard
                        label="Awaiting Info"
                        value={String(awaitingInfoCount).padStart(2, '0')}
                        description="Requests waiting for additional details from you."
                    />
                    <StatCard
                        label="Converted to Quote"
                        value={String(convertedCount).padStart(2, '0')}
                        description="Requests that have progressed into quotation."
                    />
                </section>

                <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Request List
                            </h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Review all submitted requests and their current
                                status.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="relative min-w-60">
                                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search requests..."
                                    className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                />
                            </div>

                            <div className="relative">
                                <Filter className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <select
                                    value={statusFilter}
                                    onChange={(e) =>
                                        setStatusFilter(
                                            e.target.value as 'All' | RequestStatus,
                                        )
                                    }
                                    className="min-w-50 appearance-none rounded-2xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                >
                                    <option value="All">All statuses</option>
                                    <option value="Submitted">Submitted</option>
                                    <option value="Under Review">Under Review</option>
                                    <option value="Awaiting Info">Awaiting Info</option>
                                    <option value="Converted to Quote">
                                        Converted to Quote
                                    </option>
                                    <option value="Closed">Closed</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 hidden overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 lg:block">
                        <div className="grid grid-cols-[1.3fr_1fr_0.9fr_0.9fr_1.1fr_0.7fr] gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                            <div>Request</div>
                            <div>Category</div>
                            <div>Reference</div>
                            <div>Date</div>
                            <div>Status</div>
                            <div>Action</div>
                        </div>

                        <div className="divide-y divide-slate-200 dark:divide-white/10">
                            {filteredRequests.length > 0 ? (
                                filteredRequests.map((request) => (
                                    <div
                                        key={request.id}
                                        className="grid grid-cols-[1.3fr_1fr_0.9fr_0.9fr_1.1fr_0.7fr] gap-4 px-5 py-5"
                                    >
                                        <div>
                                            <p className="font-semibold text-slate-900 dark:text-white">
                                                {request.title}
                                            </p>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                {request.note}
                                            </p>
                                        </div>

                                        <div className="text-sm text-slate-600 dark:text-slate-300">
                                            {request.category}
                                        </div>

                                        <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                            {request.reference}
                                        </div>

                                        <div className="text-sm text-slate-600 dark:text-slate-300">
                                            {request.submittedAt}
                                        </div>

                                        <div>
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                                                    request.status,
                                                )}`}
                                            >
                                                {request.status}
                                            </span>
                                        </div>

                                        <div>
                                            <Link
                                                href={`/dashboard/requests/${request.reference}`}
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
                                        No requests match your current search or
                                        filter.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 space-y-4 lg:hidden">
                        {filteredRequests.length > 0 ? (
                            filteredRequests.map((request) => (
                                <div
                                    key={request.id}
                                    className="rounded-2xl border border-slate-200 p-4 dark:border-white/10"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="font-semibold text-slate-900 dark:text-white">
                                                {request.title}
                                            </p>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                {request.category}
                                            </p>
                                        </div>

                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                                                request.status,
                                            )}`}
                                        >
                                            {request.status}
                                        </span>
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                                        <div>
                                            <p className="text-slate-400">Reference</p>
                                            <p className="font-medium text-slate-700 dark:text-slate-200">
                                                {request.reference}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400">Date</p>
                                            <p className="font-medium text-slate-700 dark:text-slate-200">
                                                {request.submittedAt}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            {request.note}
                                        </p>
                                    </div>

                                    <div className="mt-4">
                                        <Link
                                            href={`/dashboard/requests/${request.reference}`}
                                            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                                        >
                                            <Eye className="h-4 w-4" />
                                            View Request
                                        </Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-white/10">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    No requests match your current search or
                                    filter.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 dark:bg-cyan-950/30 dark:text-cyan-300">
                                <ClipboardList className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                    Request Guidance
                                </h2>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Submit complete technical details to speed up
                                    review and quotation.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 grid gap-3">
                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                    Include exact requirements
                                </p>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Add product type, intended use, location, and
                                    expected quantity where possible.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                    Attach supporting details later
                                </p>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    If final specs are not ready, you can still
                                    submit a request and follow up with more
                                    details.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-300">
                                <CircleAlert className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                    Attention Needed
                                </h2>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Requests currently waiting for your response.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                REQ-1002 needs more information
                            </p>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Please confirm the vessel type and operating region
                                so the team can finalize recommendations.
                            </p>
                            <Link
                                href="/dashboard/requests/REQ-1002"
                                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                            >
                                Respond now
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </UserLayout>
    );
}