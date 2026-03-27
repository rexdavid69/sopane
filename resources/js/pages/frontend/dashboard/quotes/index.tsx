import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Clock3,
    Download,
    Eye,
    FileText,
    Filter,
    Search,
    XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import UserLayout from '@/layouts/frontend/userlayout';

type QuoteStatus =
    | 'Draft'
    | 'Sent'
    | 'Under Review'
    | 'Accepted'
    | 'Expired'
    | 'Declined';

interface QuoteItem {
    id: string;
    reference: string;
    title: string;
    issuedAt: string;
    validUntil: string;
    amount: string;
    status: QuoteStatus;
    items: string;
    note: string;
}

const quotes: QuoteItem[] = [
    {
        id: '1',
        reference: 'Q-2031',
        title: 'Maritime connectivity equipment package',
        issuedAt: 'Mar 15, 2026',
        validUntil: 'Mar 30, 2026',
        amount: '$12,400',
        status: 'Sent',
        items: '3 line items',
        note: 'Quotation prepared for vessel communication upgrade.',
    },
    {
        id: '2',
        reference: 'Q-2027',
        title: 'VSAT airtime and installation proposal',
        issuedAt: 'Mar 10, 2026',
        validUntil: 'Mar 24, 2026',
        amount: '$8,950',
        status: 'Under Review',
        items: '2 line items',
        note: 'Commercial review in progress on your side.',
    },
    {
        id: '3',
        reference: 'Q-2018',
        title: 'Portable terminal supply quotation',
        issuedAt: 'Feb 28, 2026',
        validUntil: 'Mar 14, 2026',
        amount: '$4,200',
        status: 'Expired',
        items: '1 line item',
        note: 'Quotation validity period has ended.',
    },
    {
        id: '4',
        reference: 'Q-2009',
        title: 'Bridge communication systems proposal',
        issuedAt: 'Feb 18, 2026',
        validUntil: 'Mar 04, 2026',
        amount: '$21,600',
        status: 'Accepted',
        items: '5 line items',
        note: 'Accepted and moved forward into order processing.',
    },
    {
        id: '5',
        reference: 'Q-1997',
        title: 'Remote support service package',
        issuedAt: 'Feb 09, 2026',
        validUntil: 'Feb 23, 2026',
        amount: '$1,950',
        status: 'Declined',
        items: '1 line item',
        note: 'Quotation declined after review.',
    },
];

function getStatusClasses(status: QuoteStatus) {
    switch (status) {
        case 'Draft':
            return 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300';
        case 'Sent':
            return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/30 dark:text-cyan-300';
        case 'Under Review':
            return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300';
        case 'Accepted':
            return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300';
        case 'Expired':
            return 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300';
        case 'Declined':
            return 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300';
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

export default function QuotesIndex() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<'All' | QuoteStatus>('All');

    const filteredQuotes = useMemo(() => {
        return quotes.filter((quote) => {
            const matchesSearch =
                quote.title.toLowerCase().includes(search.toLowerCase()) ||
                quote.reference.toLowerCase().includes(search.toLowerCase()) ||
                quote.amount.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === 'All' || quote.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter]);

    const pendingCount = quotes.filter(
        (quote) => quote.status === 'Sent' || quote.status === 'Under Review',
    ).length;

    const acceptedCount = quotes.filter(
        (quote) => quote.status === 'Accepted',
    ).length;

    const expiringCount = quotes.filter(
        (quote) => quote.status === 'Expired',
    ).length;

    return (
        <UserLayout title="My Quotes">
            <div className="space-y-6">
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                                Quotations
                            </p>
                            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                                Review and manage your quotations
                            </h1>
                            <p className="mt-3 text-sm leading-6 text-slate-300 md:text-base">
                                Track active quotations, review pricing details,
                                and follow the status of approvals and validity
                                windows.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/dashboard/requests"
                                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
                            >
                                <FileText className="h-4 w-4" />
                                View Requests
                            </Link>

                            <Link
                                href="/dashboard/orders"
                                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                View Orders
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <StatCard
                        label="Pending Quotes"
                        value={String(pendingCount).padStart(2, '0')}
                        description="Quotes waiting for your response or review."
                    />
                    <StatCard
                        label="Accepted Quotes"
                        value={String(acceptedCount).padStart(2, '0')}
                        description="Quotes already approved and moving forward."
                    />
                    <StatCard
                        label="Expired Quotes"
                        value={String(expiringCount).padStart(2, '0')}
                        description="Quotes no longer within their validity period."
                    />
                </section>

                <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Quote List
                            </h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Search and review all quotations issued to your
                                account.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="relative min-w-60">
                                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search quotes..."
                                    className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                />
                            </div>

                            <div className="relative">
                                <Filter className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <select
                                    value={statusFilter}
                                    onChange={(e) =>
                                        setStatusFilter(
                                            e.target.value as 'All' | QuoteStatus,
                                        )
                                    }
                                    className="min-w-50 appearance-none rounded-2xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                >
                                    <option value="All">All statuses</option>
                                    <option value="Draft">Draft</option>
                                    <option value="Sent">Sent</option>
                                    <option value="Under Review">Under Review</option>
                                    <option value="Accepted">Accepted</option>
                                    <option value="Expired">Expired</option>
                                    <option value="Declined">Declined</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 hidden overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 lg:block">
                        <div className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr_1fr_0.9fr_0.8fr] gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                            <div>Quote</div>
                            <div>Reference</div>
                            <div>Issued</div>
                            <div>Valid Until</div>
                            <div>Amount</div>
                            <div>Status</div>
                            <div>Action</div>
                        </div>

                        <div className="divide-y divide-slate-200 dark:divide-white/10">
                            {filteredQuotes.length > 0 ? (
                                filteredQuotes.map((quote) => (
                                    <div
                                        key={quote.id}
                                        className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr_1fr_0.9fr_0.8fr] gap-4 px-5 py-5"
                                    >
                                        <div>
                                            <p className="font-semibold text-slate-900 dark:text-white">
                                                {quote.title}
                                            </p>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                {quote.items} • {quote.note}
                                            </p>
                                        </div>

                                        <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                            {quote.reference}
                                        </div>

                                        <div className="text-sm text-slate-600 dark:text-slate-300">
                                            {quote.issuedAt}
                                        </div>

                                        <div className="text-sm text-slate-600 dark:text-slate-300">
                                            {quote.validUntil}
                                        </div>

                                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                                            {quote.amount}
                                        </div>

                                        <div>
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                                                    quote.status,
                                                )}`}
                                            >
                                                {quote.status}
                                            </span>
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <Link
                                                href={`/dashboard/quotes/${quote.reference}`}
                                                className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                                            >
                                                <Eye className="h-4 w-4" />
                                                View
                                            </Link>
                                            <button
                                                type="button"
                                                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                                            >
                                                <Download className="h-4 w-4" />
                                                PDF
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="px-5 py-12 text-center">
                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                        No quotations match your current search or
                                        filter.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 space-y-4 lg:hidden">
                        {filteredQuotes.length > 0 ? (
                            filteredQuotes.map((quote) => (
                                <div
                                    key={quote.id}
                                    className="rounded-2xl border border-slate-200 p-4 dark:border-white/10"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="font-semibold text-slate-900 dark:text-white">
                                                {quote.title}
                                            </p>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                {quote.reference}
                                            </p>
                                        </div>

                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                                                quote.status,
                                            )}`}
                                        >
                                            {quote.status}
                                        </span>
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                                        <div>
                                            <p className="text-slate-400">Issued</p>
                                            <p className="font-medium text-slate-700 dark:text-slate-200">
                                                {quote.issuedAt}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400">Valid Until</p>
                                            <p className="font-medium text-slate-700 dark:text-slate-200">
                                                {quote.validUntil}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400">Amount</p>
                                            <p className="font-medium text-slate-900 dark:text-white">
                                                {quote.amount}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400">Items</p>
                                            <p className="font-medium text-slate-700 dark:text-slate-200">
                                                {quote.items}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            {quote.note}
                                        </p>
                                    </div>

                                    <div className="mt-4 flex flex-wrap gap-4">
                                        <Link
                                            href={`/dashboard/quotes/${quote.reference}`}
                                            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                                        >
                                            <Eye className="h-4 w-4" />
                                            View Quote
                                        </Link>
                                        <button
                                            type="button"
                                            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                                        >
                                            <Download className="h-4 w-4" />
                                            Download PDF
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-white/10">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    No quotations match your current search or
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
                                <Clock3 className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                    Quote Guidance
                                </h2>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Pay attention to validity dates and communicate
                                    revision needs early.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 grid gap-3">
                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                    Review validity periods
                                </p>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Quotations are typically time-bound. Review and
                                    respond before the stated validity date.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                    Request adjustments when needed
                                </p>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    If scope, quantity, or delivery assumptions
                                    change, request a revised quotation before
                                    approval.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-300">
                                <Clock3 className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                    Attention Needed
                                </h2>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Quotations that may require action soon.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 space-y-3">
                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                            Q-2031 is ready for your review
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                            Review pricing, delivery terms, and
                                            validity date.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <div className="flex items-start gap-3">
                                    <XCircle className="mt-0.5 h-5 w-5 text-amber-600 dark:text-amber-400" />
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                            Q-2018 has expired
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                            Contact Sopane if you need the quotation
                                            refreshed or revised.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link
                            href="/contact"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-600 transition hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                        >
                            Contact Sopane
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </section>
            </div>
        </UserLayout>
    );
}