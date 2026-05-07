import { Link, usePage, Head } from '@inertiajs/react';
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

interface QuoteItem {
    id: string;
    reference: string;
    title: string;
    issuedAt: string;
    validUntil: string;
    amount: string;
    status: string;
    items: string;
    note: string;
}

function getStatusClasses(status: string) {
    const s = status.toLowerCase();
    if (s.includes('quoted')) return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/30 dark:text-cyan-300';
    if (s.includes('accepted') || s.includes('converted')) return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300';
    if (s.includes('expired')) return 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300';
    if (s.includes('declined')) return 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300';
    return 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300';
}

export default function QuotesIndex() {
    const { quotes } = usePage<{ quotes: QuoteItem[] }>().props;
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const filteredQuotes = useMemo(() => {
        return quotes.filter((quote) => {
            const matchesSearch =
                quote.title.toLowerCase().includes(search.toLowerCase()) ||
                quote.reference.toLowerCase().includes(search.toLowerCase());
            const matchesStatus = statusFilter === 'All' || quote.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter, quotes]);

    return (
        <UserLayout title="My Quotes">
            <Head title="My Quotes" />
            <div className="space-y-6">
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">Quotations</p>
                            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Your Active Quotes</h1>
                        </div>
                        <div className="flex gap-3">
                            <Link href="/dashboard/requests" className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white hover:bg-cyan-400">
                                <FileText className="h-4 w-4" /> View Requests
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="relative min-w-60">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search quotes..."
                                className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 text-sm outline-none dark:border-white/10 dark:bg-slate-950 dark:text-white"
                            />
                        </div>
                    </div>

                    <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
                        <div className="hidden lg:grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_0.8fr] gap-4 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase text-slate-500 dark:bg-white/5">
                            <div>Details</div>
                            <div>Reference</div>
                            <div>Issued</div>
                            <div>Amount</div>
                            <div>Status</div>
                            <div>Action</div>
                        </div>

                        <div className="divide-y divide-slate-200 dark:divide-white/10">
                            {filteredQuotes.length > 0 ? (
                                filteredQuotes.map((quote) => (
                                    <div key={quote.id} className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_0.8fr] gap-4 px-5 py-5 items-center">
                                        <div>
                                            <p className="font-semibold text-slate-900 dark:text-white">{quote.title}</p>
                                            <p className="text-xs text-slate-500">{quote.items}</p>
                                        </div>
                                        <div className="text-sm font-medium">{quote.reference}</div>
                                        <div className="text-sm">{quote.issuedAt}</div>
                                        <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400">{quote.amount}</div>
                                        <div>
                                            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(quote.status)}`}>
                                                {quote.status}
                                            </span>
                                        </div>
                                        <div className="flex gap-3">
                                            <Link href={`/dashboard/requests/${quote.id}`} className="text-cyan-600 hover:underline text-sm font-medium">
                                                View
                                            </Link>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-10 text-center text-slate-500">No quotes found.</div>
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </UserLayout>
    );
}