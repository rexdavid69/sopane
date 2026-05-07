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
import { useEffect, useMemo, useRef, useState } from 'react';

interface AdminTopbarProps {
    title?: string;
}

interface AuthUser {
    id: number;
    name: string;
    email: string;
    role?: string;
}

interface NotificationItem {
    id: number;
    type: string;
    title: string;
    message?: string | null;
    action_url?: string | null;
    level?: string | null;
    data?: Record<string, unknown> | null;
    read_at?: string | null;
    created_at?: string | null;
}

interface PageProps {
    auth?: {
        user?: AuthUser | null;
    };
    notifications?: {
        items?: NotificationItem[];
        unreadCount?: number;
    };
    [key: string]: unknown;
}

function formatTime(value?: string | null) {
    if (!value) return '';

    return new Date(value).toLocaleString('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short',
    });
}

function initialsFromName(name?: string | null) {
    if (!name) return 'A';

    const parts = name.trim().split(/\s+/).filter(Boolean);

    if (parts.length === 1) {
        return parts[0].slice(0, 1).toUpperCase();
    }

    return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

function notificationLevelClasses(level?: string | null) {
    const value = (level ?? 'info').toLowerCase();

    if (value === 'success') {
        return 'bg-emerald-500';
    }

    if (value === 'warning') {
        return 'bg-amber-500';
    }

    if (value === 'error' || value === 'danger') {
        return 'bg-rose-500';
    }

    return 'bg-cyan-500';
}

export default function AdminTopbar({ title }: AdminTopbarProps) {
    const { url, props } = usePage<PageProps>();
    const user = props.auth?.user ?? null;
    const notifications = props.notifications?.items ?? [];
    const unreadCount = props.notifications?.unreadCount ?? 0;

    const [darkMode, setDarkMode] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        return localStorage.getItem('admin-theme') === 'dark';
    });

    const [mobileOpen, setMobileOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const notificationMenuRef = useRef<HTMLDivElement | null>(null);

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

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                notificationMenuRef.current &&
                !notificationMenuRef.current.contains(event.target as Node)
            ) {
                setNotificationsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const closeMobileMenu = () => setMobileOpen(false);

    const handleNotificationClick = (notification: NotificationItem) => {
        const goToUrl = notification.action_url;

        router.post(
            `/notifications/${notification.id}/read`,
            {},
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    setNotificationsOpen(false);

                    if (goToUrl) {
                        router.visit(goToUrl);
                    }
                },
            },
        );
    };

    const handleMarkAllRead = () => {
        router.post(
            '/notifications/read-all',
            {},
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    setNotificationsOpen(false);
                },
            },
        );
    };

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

                    <div className="relative" ref={notificationMenuRef}>
                        <button
                            type="button"
                            onClick={() =>
                                setNotificationsOpen((prev) => !prev)
                            }
                            className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                            aria-label="Open notifications"
                        >
                            <Bell className="h-5 w-5" />
                            {unreadCount > 0 ? (
                                <span className="absolute top-1.5 right-1.5 inline-flex min-h-4.5 min-w-4.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                                    {unreadCount > 99 ? '99+' : unreadCount}
                                </span>
                            ) : null}
                        </button>

                        {notificationsOpen ? (
                            <div className="absolute right-0 z-50 mt-3 w-90 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-950">
                                <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                            Notifications
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            {unreadCount} unread
                                        </p>
                                    </div>

                                    {notifications.length > 0 ? (
                                        <button
                                            type="button"
                                            onClick={handleMarkAllRead}
                                            className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                                        >
                                            Mark all read
                                        </button>
                                    ) : null}
                                </div>

                                <div className="max-h-105 overflow-y-auto">
                                    {notifications.length > 0 ? (
                                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                            {notifications.map(
                                                (notification) => (
                                                    <button
                                                        key={notification.id}
                                                        type="button"
                                                        onClick={() =>
                                                            handleNotificationClick(
                                                                notification,
                                                            )
                                                        }
                                                        className="flex w-full items-start gap-3 px-4 py-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-900"
                                                    >
                                                        <span
                                                            className={`mt-1 h-2.5 w-2.5 rounded-full ${notificationLevelClasses(
                                                                notification.level,
                                                            )}`}
                                                        />

                                                        <div className="min-w-0 flex-1">
                                                            <div className="flex items-start justify-between gap-3">
                                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                                    {
                                                                        notification.title
                                                                    }
                                                                </p>

                                                                {!notification.read_at ? (
                                                                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
                                                                ) : null}
                                                            </div>

                                                            {notification.message ? (
                                                                <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                                                                    {
                                                                        notification.message
                                                                    }
                                                                </p>
                                                            ) : null}

                                                            <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
                                                                {formatTime(
                                                                    notification.created_at,
                                                                )}
                                                            </p>
                                                        </div>
                                                    </button>
                                                ),
                                            )}
                                        </div>
                                    ) : (
                                        <div className="px-4 py-10 text-center">
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">
                                                No notifications yet
                                            </p>
                                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                                New request and quote updates
                                                will appear here.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : null}
                    </div>

                    <div className="hidden items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900 sm:flex">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-600 font-semibold text-white">
                            {initialsFromName(user?.name)}
                        </div>
                        <div className="leading-tight">
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                {user?.name || 'Admin'}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                {user?.email || 'admin@sopane.com'}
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

                        <button
                            type="button"
                            onClick={() => {
                                closeMobileMenu();
                                setNotificationsOpen(true);
                            }}
                            className="rounded-xl px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Notifications
                            {unreadCount > 0 ? ` (${unreadCount})` : ''}
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}