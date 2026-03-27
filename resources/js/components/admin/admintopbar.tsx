/* eslint-disable react-hooks/set-state-in-effect */
import { Link, router, usePage } from '@inertiajs/react';
import {
    Bell,
    ChevronDown,
    Menu,
    Moon,
    Search,
    Sun,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

interface AdminTopbarProps {
    title?: string;
}

export default function AdminTopbar({ title }: AdminTopbarProps) {
    const { url } = usePage();
    const [darkMode, setDarkMode] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        return localStorage.getItem('admin-theme') === 'dark';
    });

    const [mobileOpen, setMobileOpen] = useState(false);

    const isManufacturersSectionActive = useMemo(() => {
        return (
            url.startsWith('/admin/manufacturers') ||
            url.startsWith('/admin/categories')
        );
    }, [url]);

    const [manufacturersOpen, setManufacturersOpen] = useState(
        isManufacturersSectionActive,
    );

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('admin-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('admin-theme', 'light');
        }
    }, [darkMode]);

    useEffect(() => {
        if (isManufacturersSectionActive) {
            setManufacturersOpen(true);
        }
    }, [isManufacturersSectionActive]);

    const closeMobileMenu = () => setMobileOpen(false);

    return (
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
            <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-6 lg:px-8">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
                        aria-label="Toggle mobile menu"
                    >
                        {mobileOpen ? (
                            <X className="h-5 w-5" />
                        ) : (
                            <Menu className="h-5 w-5" />
                        )}
                    </button>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                            Admin Workspace
                        </p>
                        <h1 className="text-lg font-bold text-slate-900 dark:text-white md:text-2xl">
                            {title || 'Dashboard'}
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-2 md:gap-3">
                    <div className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900 md:flex">
                        <Search className="h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search admin..."
                            className="w-40 bg-transparent text-sm outline-none xl:w-64"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => setDarkMode((prev) => !prev)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        aria-label="Toggle theme"
                    >
                        {darkMode ? (
                            <Sun className="h-5 w-5" />
                        ) : (
                            <Moon className="h-5 w-5" />
                        )}
                    </button>

                    <Link
                        href="/admin/notifications"
                        className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-rose-500" />
                    </Link>

                    <div className="hidden items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900 sm:flex">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-600 font-semibold text-white">
                            A
                        </div>
                        <div className="leading-tight">
                            <p className="text-sm font-semibold">Admin</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                admin@sopane.com
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => router.post('/admin/logout')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:opacity-90 dark:bg-white dark:text-slate-900"
                    >
                        Logout
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="border-t border-slate-200 px-4 py-4 dark:border-slate-800 lg:hidden">
                    <div className="mb-4 flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
                        <Search className="h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search admin..."
                            className="w-full bg-transparent text-sm outline-none"
                        />
                    </div>

                    <div className="grid gap-2">
                        <Link
                            href="/admin/dashboard"
                            onClick={closeMobileMenu}
                            className="rounded-xl px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Dashboard
                        </Link>

                        <Link
                            href="/admin/products"
                            onClick={closeMobileMenu}
                            className="rounded-xl px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Products
                        </Link>

                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800">
                            <div className="flex items-center justify-between px-3 py-2">
                                <Link
                                    href="/admin/manufacturers"
                                    onClick={closeMobileMenu}
                                    className="flex-1 rounded-xl hover:text-cyan-600"
                                >
                                    Manufacturers
                                </Link>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setManufacturersOpen((prev) => !prev)
                                    }
                                    className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                                    aria-label="Toggle manufacturers submenu"
                                >
                                    <ChevronDown
                                        className={`h-4 w-4 transition-transform ${
                                            manufacturersOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                            </div>

                            {manufacturersOpen && (
                                <div className="border-t border-slate-200 px-2 py-2 dark:border-slate-800">
                                    <Link
                                        href="/admin/categories"
                                        onClick={closeMobileMenu}
                                        className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
                                    >
                                        Categories
                                    </Link>
                                </div>
                            )}
                        </div>

                        <Link
                            href="/admin/users"
                            onClick={closeMobileMenu}
                            className="rounded-xl px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Users
                        </Link>

                        <Link
                            href="/admin/orders"
                            onClick={closeMobileMenu}
                            className="rounded-xl px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Orders
                        </Link>

                        <Link
                            href="/admin/requests"
                            onClick={closeMobileMenu}
                            className="rounded-xl px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Requests
                        </Link>

                        <Link
                            href="/admin/notifications"
                            onClick={closeMobileMenu}
                            className="rounded-xl px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Notifications
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}