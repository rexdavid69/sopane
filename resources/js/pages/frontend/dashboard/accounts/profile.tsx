import { Head } from '@inertiajs/react';
import { Mail, Phone, Save, User, UserCircle } from 'lucide-react';
import UserLayout from '@/layouts/frontend/userlayout';

export default function Profile() {
    return (
        <UserLayout title="Profile">
            <Head title="Profile" />

            <div className="space-y-6">
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                        Account
                    </p>
                    <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                        Personal profile
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 md:text-base">
                        Manage your personal contact details and keep your account
                        information up to date.
                    </p>
                </section>

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.85fr_1.15fr]">
                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
                        <div className="flex flex-col items-center text-center">
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-cyan-600 text-white shadow-sm">
                                <UserCircle className="h-12 w-12" />
                            </div>

                            <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
                                David Rex
                            </h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Customer Account
                            </p>

                            <div className="mt-6 w-full space-y-3 rounded-2xl bg-slate-50 p-4 text-left dark:bg-white/5">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                                        Email
                                    </p>
                                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                                        david@example.com
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                                        Phone
                                    </p>
                                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                                        +234 800 000 0000
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                                        Role
                                    </p>
                                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                                        Procurement Contact
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                Edit profile
                            </h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Update your personal information used for account
                                communication and request follow-ups.
                            </p>
                        </div>

                        <form className="mt-6 space-y-5">
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                        First Name
                                    </label>
                                    <div className="relative">
                                        <User className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="text"
                                            defaultValue="David"
                                            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                        Last Name
                                    </label>
                                    <div className="relative">
                                        <User className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="text"
                                            defaultValue="Rex"
                                            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="email"
                                        defaultValue="david@example.com"
                                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                    Phone Number
                                </label>
                                <div className="relative">
                                    <Phone className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="text"
                                        defaultValue="+234 800 000 0000"
                                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                                    Job Title
                                </label>
                                <input
                                    type="text"
                                    defaultValue="Procurement Contact"
                                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                                />
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 rounded-2xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
                                >
                                    <Save className="h-4 w-4" />
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </UserLayout>
    );
}