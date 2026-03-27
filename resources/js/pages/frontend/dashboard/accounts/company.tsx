import { Head } from '@inertiajs/react';
import { Building2, MapPin, Save, UserSquare2 } from 'lucide-react';
import UserLayout from '@/layouts/frontend/userlayout';

export default function Company() {
    return (
        <UserLayout title="Company Details">
            <Head title="Company Details" />

            <div className="space-y-6">
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                        Account
                    </p>
                    <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                        Company details
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 md:text-base">
                        Manage the company information associated with your
                        requests, quotations, orders, and documents.
                    </p>
                </section>

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.8fr_1.2fr]">
                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 dark:bg-cyan-950/30 dark:text-cyan-300">
                                <Building2 className="h-7 w-7" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                    Sopane Client Account
                                </h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Registered business profile
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 space-y-4 rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                                    Company Name
                                </p>
                                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                                    David Marine Services Ltd.
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                                    Primary Contact
                                </p>
                                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                                    David Rex
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                                    Industry
                                </p>
                                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                                    Maritime Operations
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                                    Registered Address
                                </p>
                                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                                    Port Harcourt, Rivers State, Nigeria
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Update company information
                            </h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Keep your company profile accurate for billing,
                                documentation, and order coordination.
                            </p>
                        </div>

                        <form className="mt-6 space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                    Company Name
                                </label>
                                <div className="relative">
                                    <Building2 className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="text"
                                        defaultValue="David Marine Services Ltd."
                                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                        Contact Person
                                    </label>
                                    <div className="relative">
                                        <UserSquare2 className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="text"
                                            defaultValue="David Rex"
                                            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                        Industry
                                    </label>
                                    <input
                                        type="text"
                                        defaultValue="Maritime Operations"
                                        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                    Company Address
                                </label>
                                <div className="relative">
                                    <MapPin className="pointer-events-none absolute top-4 left-3 h-4 w-4 text-slate-400" />
                                    <textarea
                                        rows={4}
                                        defaultValue="Port Harcourt, Rivers State, Nigeria"
                                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                        Tax / Registration ID
                                    </label>
                                    <input
                                        type="text"
                                        defaultValue="REG-0021345"
                                        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                        Company Email
                                    </label>
                                    <input
                                        type="email"
                                        defaultValue="info@davidmarine.com"
                                        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 rounded-2xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
                                >
                                    <Save className="h-4 w-4" />
                                    Save Company Details
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </UserLayout>
    );
}