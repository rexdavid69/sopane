import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Plus,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import UserLayout from '@/layouts/frontend/userlayout';

type RequestStatus =
    | 'pending'
    | 'under_review'
    | 'quoted'
    | 'rejected'
    | 'converted'
    | string;

interface RequestRow {
    id: number;
    reference: string;
    status: RequestStatus;
    items_count: number;
    total: number | null;
    created_at?: string | null;
    quoted_at?: string | null;
}

interface Props {
    requests: RequestRow[];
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

function formatStatusLabel(status: RequestStatus) {
    return status.replaceAll('_', ' ');
}

function getStatusClasses(status: RequestStatus) {
    switch (status) {
        case 'pending':
            return 'bg-cyan-50 text-cyan-700';
        case 'under_review':
            return 'bg-indigo-50 text-indigo-700';
        case 'quoted':
            return 'bg-emerald-50 text-emerald-700';
        case 'rejected':
            return 'bg-rose-50 text-rose-700';
        case 'converted':
            return 'bg-violet-50 text-violet-700';
        default:
            return 'bg-slate-100 text-slate-700';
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
        <div className="rounded-2xl border p-4">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-gray-400">{description}</p>
        </div>
    );
}

export default function RequestsIndex({ requests }: Props) {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | RequestStatus>('all');

    const filteredRequests = useMemo(() => {
        return requests.filter((request) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                request.reference.toLowerCase().includes(searchText) ||
                request.status.toLowerCase().includes(searchText);

            const matchesStatus =
                statusFilter === 'all' || request.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [requests, search, statusFilter]);

    const openCount = requests.filter(
        (r) => !['rejected', 'converted'].includes(r.status),
    ).length;

    const underReviewCount = requests.filter(
        (r) => r.status === 'under_review',
    ).length;

    const quotedCount = requests.filter(
        (r) => r.status === 'quoted',
    ).length;

    return (
        <UserLayout title="My Requests">
            <Head title="My Requests" />

            <div className="space-y-6">

                {/* HEADER */}
                <section className="p-6 bg-black text-white rounded-xl">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold">
                                My Requests
                            </h1>
                            <p className="text-sm text-gray-300">
                                Track and manage your quote requests
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <Link
                                href="/request-quote"
                                className="bg-cyan-500 px-4 py-2 rounded text-white flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                New
                            </Link>

                            <Link
                                href="/products"
                                className="border px-4 py-2 rounded flex items-center gap-2"
                            >
                                Browse
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* STATS */}
                <section className="grid md:grid-cols-3 gap-4">
                    <StatCard label="Open" value={String(openCount)} description="Active" />
                    <StatCard label="Review" value={String(underReviewCount)} description="Processing" />
                    <StatCard label="Quoted" value={String(quotedCount)} description="Ready" />
                </section>

                {/* FILTER */}
                <section className="flex gap-3">
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search..."
                        className="border px-3 py-2 rounded w-full"
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as any)}
                        className="border px-3 py-2 rounded"
                    >
                        <option value="all">All</option>
                        <option value="pending">Pending</option>
                        <option value="under_review">Under review</option>
                        <option value="quoted">Quoted</option>
                        <option value="rejected">Rejected</option>
                        <option value="converted">Converted</option>
                    </select>
                </section>

                {/* LIST */}
                <section className="space-y-4">
                    {filteredRequests.length > 0 ? (
                        filteredRequests.map((request) => (
                            <div
                                key={request.id}
                                className="border p-4 rounded-xl flex justify-between items-center"
                            >
                                <div>
                                    <p className="font-bold">
                                        {request.reference}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {formatDate(request.created_at)}
                                    </p>

                                    <span
                                        className={`inline-block mt-1 px-2 py-1 text-xs rounded ${getStatusClasses(
                                            request.status,
                                        )}`}
                                    >
                                        {formatStatusLabel(request.status)}
                                    </span>
                                </div>

                                <div className="text-right">
                                    <p className="font-medium">
                                        {formatCurrency(request.total)}
                                    </p>

                                   {/* ✅ ACTION SWITCH FIX */}
{request.status === 'converted' ? (
    <Link
        href={`/dashboard/quotes/${request.id}/checkout`}
        className="text-emerald-600 text-sm font-medium"
    >
        Continue to Checkout →
    </Link>
) : (
    <Link
        href={`/dashboard/requests/${request.id}`}
        className="text-cyan-600 text-sm"
    >
        View →
    </Link>
)}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-500">
                            No requests found
                        </p>
                    )}
                </section>

                {/* HELP */}
                <section className="grid md:grid-cols-2 gap-4">
                    <div className="border p-4 rounded">
                        <h3 className="font-bold">Flow</h3>
                        <p className="text-sm text-gray-500">
                            Request → Review → Quote → Accept → Checkout
                        </p>
                    </div>

                    <div className="border p-4 rounded">
                        <h3 className="font-bold">Tip</h3>
                        <p className="text-sm text-gray-500">
                            Accept a quote to continue to checkout.
                        </p>
                    </div>
                </section>

            </div>
        </UserLayout>
    );
}
