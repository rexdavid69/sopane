import { Head, Link } from '@inertiajs/react';
import { FileText, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import AdminLayout from '@/layouts/admin/adminlayout';

interface RequestRow {
    id: number;
    reference: string;
    status: 'pending' | 'under_review' | 'quoted' | 'rejected' | 'converted' | string;
    full_name: string;
    email: string;
    phone?: string | null;
    company_name?: string | null;
    items_count: number;
    subtotal: number | null;
    discount: number | null;
    tax: number | null;
    total: number | null;
    quoted_at?: string | null;
    created_at?: string | null;
    user?: {
        id: number;
        name: string;
        email: string;
    } | null;
}

interface Props {
    requests: RequestRow[];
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

export default function AdminRequestsIndex({ requests }: Props) {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');

    const filteredRequests = useMemo(() => {
        return requests.filter((request) => {
            const matchesSearch =
                !search ||
                request.reference.toLowerCase().includes(search.toLowerCase()) ||
                request.full_name.toLowerCase().includes(search.toLowerCase()) ||
                request.email.toLowerCase().includes(search.toLowerCase()) ||
                (request.company_name ?? '')
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesStatus =
                status === 'all' ? true : request.status === status;

            return matchesSearch && matchesStatus;
        });
    }, [requests, search, status]);

    return (
        <AdminLayout>
            <Head title="Quote Requests" />

            <div className="space-y-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">
                            Admin
                        </p>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Quote Requests
                        </h1>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            Review incoming requests, price items, and move them through the quote workflow.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="relative">
                            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search reference, name, email..."
                                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 shadow-sm outline-none ring-0 transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                            />
                        </div>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        >
                            <option value="all">All statuses</option>
                            <option value="pending">Pending</option>
                            <option value="under_review">Under review</option>
                            <option value="quoted">Quoted</option>
                            <option value="rejected">Rejected</option>
                            <option value="converted">Converted</option>
                        </select>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Total Requests
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                            {requests.length}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Pending
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                            {requests.filter((item) => item.status === 'pending').length}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Under Review
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                            {requests.filter((item) => item.status === 'under_review').length}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Quoted
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                            {requests.filter((item) => item.status === 'quoted').length}
                        </p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
                    {filteredRequests.length ? (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                                <thead className="bg-slate-50 dark:bg-slate-900/60">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            Request
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            Customer
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            Status
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            Items
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            Total
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            Created
                                        </th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {filteredRequests.map((request) => (
                                        <tr
                                            key={request.id}
                                            className="hover:bg-slate-50/80 dark:hover:bg-slate-900/40"
                                        >
                                            <td className="px-6 py-4 align-top">
                                                <div className="font-semibold text-slate-900 dark:text-white">
                                                    {request.reference}
                                                </div>
                                                <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                    {request.company_name || 'No company'}
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 align-top">
                                                <div className="font-medium text-slate-900 dark:text-white">
                                                    {request.full_name}
                                                </div>
                                                <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                    {request.email}
                                                </div>
                                                {request.phone ? (
                                                    <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                        {request.phone}
                                                    </div>
                                                ) : null}
                                            </td>

                                            <td className="px-6 py-4 align-top">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClasses(
                                                        request.status,
                                                    )}`}
                                                >
                                                    {request.status.replace('_', ' ')}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 align-top text-sm text-slate-700 dark:text-slate-300">
                                                {request.items_count}
                                            </td>

                                            <td className="px-6 py-4 align-top text-sm font-medium text-slate-900 dark:text-white">
                                                {request.total !== null
                                                    ? formatCurrency(request.total)
                                                    : '—'}
                                            </td>

                                            <td className="px-6 py-4 align-top text-sm text-slate-600 dark:text-slate-400">
                                                {formatDate(request.created_at)}
                                            </td>

                                            <td className="px-6 py-4 text-right align-top">
                                                <Link
                                                    href={`/admin/requests/${request.id}`}
                                                    className="inline-flex items-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-cyan-600 dark:hover:bg-cyan-500"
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
                        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                            <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-900">
                                <FileText className="h-8 w-8 text-slate-500 dark:text-slate-400" />
                            </div>
                            <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                                No requests found
                            </h2>
                            <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                                Try changing your search or status filter.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
