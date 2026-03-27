import { Head } from '@inertiajs/react';
import { KeyRound, Lock, Save, Shield, Smartphone } from 'lucide-react';
import UserLayout from '@/layouts/frontend/userlayout';

export default function Security() {
    return (
        <UserLayout title="Security">
            <Head title="Security" />

            <div className="space-y-6">
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                        Account
                    </p>
                    <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                        Security settings
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 md:text-base">
                        Protect your account by updating your password and
                        reviewing your security preferences.
                    </p>
                </section>

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.9fr_1.1fr]">
                    <section className="space-y-6">
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 dark:bg-cyan-950/30 dark:text-cyan-300">
                                    <Shield className="h-6 w-6" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                        Security overview
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                        Your account is protected with standard
                                        login credentials and account verification.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600 dark:text-slate-300">
                                        Password status
                                    </span>
                                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300">
                                        Active
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600 dark:text-slate-300">
                                        Two-factor authentication
                                    </span>
                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-300">
                                        Not Enabled
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-600 dark:text-slate-300">
                                        Last password update
                                    </span>
                                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                        45 days ago
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Recommendations
                            </h2>

                            <div className="mt-5 space-y-3">
                                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                    <div className="flex items-start gap-3">
                                        <KeyRound className="mt-0.5 h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                Use a strong unique password
                                            </p>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                Avoid reusing passwords across
                                                different services.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                    <div className="flex items-start gap-3">
                                        <Smartphone className="mt-0.5 h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                Enable extra verification later
                                            </p>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                Add a second layer of protection when
                                                multi-factor authentication is available.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Change password
                            </h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Update your password regularly to keep your account
                                secure.
                            </p>
                        </div>

                        <form className="mt-6 space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                    Current Password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="password"
                                        placeholder="Enter current password"
                                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                    New Password
                                </label>
                                <div className="relative">
                                    <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="password"
                                        placeholder="Enter new password"
                                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                    Confirm New Password
                                </label>
                                <div className="relative">
                                    <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="password"
                                        placeholder="Confirm new password"
                                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                    Password tips
                                </p>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Use at least 8 characters with a mix of letters,
                                    numbers, and symbols.
                                </p>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 rounded-2xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
                                >
                                    <Save className="h-4 w-4" />
                                    Update Password
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </UserLayout>
    );
}