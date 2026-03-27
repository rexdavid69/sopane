import type { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';
import {
    ChevronDown,
    ClipboardList,
    FileText,
    Package,
    LayoutDashboard,
    LogOut,
    Menu,
    Settings,
    Shield,
    User,
    UserRound,
    X,
} from 'lucide-react';
import type { ReactNode} from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import AppLogo from '@/components/app-logo';

interface AuthUser {
    id: number;
    name: string;
    email?: string;
}

interface CustomPageProps extends InertiaPageProps {
    auth?: {
        user?: AuthUser | null;
    };
    [key: string]: unknown;
}

interface UserLayoutProps {
    children: ReactNode;
    title?: string;
}

interface NavLinkItemProps {
    href: string;
    icon: React.ElementType;
    label: string;
    active: boolean;
    collapsed: boolean;
}

interface AccountSubLinkProps {
    href: string;
    label: string;
    icon: React.ElementType;
    active: boolean;
}

function NavLinkItem({
    href,
    icon: Icon,
    label,
    active,
    collapsed,
}: NavLinkItemProps) {
    return (
        <Link
            href={href}
            title={collapsed ? label : undefined}
            className={`group flex items-center rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                collapsed ? 'justify-center' : 'gap-3'
            } ${
                active
                    ? 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/30 dark:text-cyan-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
            }`}
        >
            <Icon
                className={`h-5 w-5 shrink-0 ${
                    active
                        ? 'text-cyan-600 dark:text-cyan-300'
                        : 'text-slate-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-300'
                }`}
            />
            {!collapsed && <span>{label}</span>}
        </Link>
    );
}

function AccountSubLink({
    href,
    label,
    icon: Icon,
    active,
}: AccountSubLinkProps) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition ${
                active
                    ? 'bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white'
            }`}
        >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{label}</span>
        </Link>
    );
}

export default function UserLayout({
    children,
    title = 'Overview',
}: UserLayoutProps) {
    const page = usePage<CustomPageProps>();
    const user = page.props.auth?.user ?? null;

    const currentPath = useMemo(() => page.url.split('?')[0], [page.url]);

    const isAccountRoute = currentPath.startsWith('/dashboard/account');

    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [manualAccountOpen, setManualAccountOpen] = useState(false);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

    const profileDropdownRef = useRef<HTMLDivElement | null>(null);

    const accountOpen = isAccountRoute || manualAccountOpen;

    const isActive = (href: string) => {
        if (href === '/') return currentPath === '/';
        return currentPath === href || currentPath.startsWith(`${href}/`);
    };

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setMobileSidebarOpen(false);
                setProfileDropdownOpen(false);
            }
        };

        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                profileDropdownRef.current &&
                !profileDropdownRef.current.contains(event.target as Node)
            ) {
                setProfileDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () =>
            document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const sidebarContent = (
        <>
            <div className="mb-8 flex items-center justify-center">
                <Link href="/" className="flex items-center justify-center">
                    <div className="h-12 w-auto">
                        <AppLogo />
                    </div>
                </Link>
            </div>

            {!sidebarCollapsed && (
                <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                        Sopane Global
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                        Client Portal
                    </h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Manage requests, quotations, orders, documents, and
                        account details in one place.
                    </p>
                </div>
            )}

            <nav className="flex flex-1 flex-col gap-6">
                <div>
                    {!sidebarCollapsed && (
                        <p className="mb-2 px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                            Main
                        </p>
                    )}

                    <div className="flex flex-col gap-2">
                        <NavLinkItem
                            href="/dashboard"
                            icon={LayoutDashboard}
                            label="Overview"
                            active={isActive('/dashboard')}
                            collapsed={sidebarCollapsed}
                        />
                    </div>
                </div>

                <div>
                    {!sidebarCollapsed && (
                        <p className="mb-2 px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                            Business
                        </p>
                    )}

                    <div className="flex flex-col gap-2">
                        <NavLinkItem
                            href="/dashboard/requests"
                            icon={ClipboardList}
                            label="My Requests"
                            active={isActive('/dashboard/requests')}
                            collapsed={sidebarCollapsed}
                        />

                        <NavLinkItem
                            href="/dashboard/quotes"
                            icon={FileText}
                            label="My Quotes"
                            active={isActive('/dashboard/quotes')}
                            collapsed={sidebarCollapsed}
                        />

                        <NavLinkItem
                            href="/dashboard/orders"
                            icon={Package}
                            label="My Orders"
                            active={isActive('/dashboard/orders')}
                            collapsed={sidebarCollapsed}
                        />

                        <NavLinkItem
                            href="/dashboard/documents"
                            icon={FileText}
                            label="Documents"
                            active={isActive('/dashboard/documents')}
                            collapsed={sidebarCollapsed}
                        />
                    </div>
                </div>

                <div className="border-t border-slate-200 pt-4 dark:border-white/10">
                    {!sidebarCollapsed && (
                        <p className="mb-2 px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                            Account
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={() => setManualAccountOpen((prev) => !prev)}
                        title={sidebarCollapsed ? 'Account' : undefined}
                        className={`flex w-full items-center rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                            isAccountRoute
                                ? 'bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white'
                                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                        } ${
                            sidebarCollapsed ? 'justify-center' : 'justify-between'
                        }`}
                    >
                        <span
                            className={`flex items-center ${
                                sidebarCollapsed ? 'justify-center' : 'gap-3'
                            }`}
                        >
                            <Settings className="h-5 w-5 shrink-0 text-slate-400" />
                            {!sidebarCollapsed && <span>Account</span>}
                        </span>

                        {!sidebarCollapsed && (
                            <ChevronDown
                                className={`h-4 w-4 transition-transform ${
                                    accountOpen ? 'rotate-180' : ''
                                }`}
                            />
                        )}
                    </button>

                    {accountOpen && !sidebarCollapsed && (
                        <div className="ml-6 mt-2 flex flex-col gap-1">
                            <AccountSubLink
                                href="/dashboard/account/profile"
                                label="Profile"
                                icon={UserRound}
                                active={
                                    currentPath === '/dashboard/account/profile'
                                }
                            />
                            <AccountSubLink
                                href="/dashboard/account/company"
                                label="Company Details"
                                icon={User}
                                active={
                                    currentPath === '/dashboard/account/company'
                                }
                            />
                            <AccountSubLink
                                href="/dashboard/account/security"
                                label="Security"
                                icon={Shield}
                                active={
                                    currentPath === '/dashboard/account/security'
                                }
                            />
                        </div>
                    )}
                </div>
            </nav>

                    </>
    );

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-[#020617]">
            {mobileSidebarOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar overlay"
                    onClick={() => setMobileSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/50 md:hidden"
                />
            )}

            <div className="flex min-h-screen">
                <aside
                    className={`fixed left-0 top-0 z-50 flex h-full w-72 transform flex-col border-r border-slate-200 bg-white px-4 py-6 shadow-2xl transition-transform duration-300 md:hidden dark:border-white/10 dark:bg-slate-950 ${
                        mobileSidebarOpen
                            ? 'translate-x-0'
                            : '-translate-x-full'
                    }`}
                >
                    <div className="mb-4 flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                            Menu
                        </span>
                        <button
                            type="button"
                            onClick={() => setMobileSidebarOpen(false)}
                            className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-white/5"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {sidebarContent}
                </aside>

                <aside
                    className={`hidden border-r border-slate-200 bg-white py-6 shadow-sm md:flex md:flex-col dark:border-white/10 dark:bg-slate-950 ${
                        sidebarCollapsed ? 'w-24 px-3' : 'w-80 px-5'
                    } transition-all duration-300`}
                >
                    {sidebarContent}
                </aside>

                <div className="flex min-w-0 flex-1 flex-col">
                    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 px-4 py-4 backdrop-blur md:px-8 dark:border-white/10 dark:bg-slate-950/80">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setMobileSidebarOpen(true)}
                                    className="inline-flex rounded-xl p-2 hover:bg-slate-100 md:hidden dark:hover:bg-white/5"
                                >
                                    <Menu className="h-5 w-5" />
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setSidebarCollapsed((prev) => !prev)
                                    }
                                    className="hidden rounded-xl p-2 hover:bg-slate-100 md:inline-flex dark:hover:bg-white/5"
                                    title={
                                        sidebarCollapsed
                                            ? 'Expand sidebar'
                                            : 'Collapse sidebar'
                                    }
                                >
                                    <Menu className="h-5 w-5" />
                                </button>

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                                        Sopane Portal
                                    </p>
                                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                                        {title}
                                    </h1>
                                </div>
                            </div>

                            <div className="relative" ref={profileDropdownRef}>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setProfileDropdownOpen((prev) => !prev)
                                    }
                                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-600 text-white">
                                        <User className="h-5 w-5" />
                                    </div>

                                    <div className="hidden text-left sm:block">
                                        <p className="max-w-35 truncate text-sm font-semibold text-slate-900 dark:text-white">
                                            {user?.name ?? 'Guest'}
                                        </p>
                                        <p className="max-w-40 truncate text-xs text-slate-500 dark:text-slate-400">
                                            {user?.email ?? 'User account'}
                                        </p>
                                    </div>

                                    <ChevronDown
                                        className={`h-4 w-4 text-slate-500 transition-transform dark:text-slate-400 ${
                                            profileDropdownOpen
                                                ? 'rotate-180'
                                                : ''
                                        }`}
                                    />
                                </button>

                                {profileDropdownOpen && (
                                    <div className="absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-slate-950">
                                        {user ? (
                                            <>
                                                <Link
                                                    href="/dashboard/account/profile"
                                                    className="block px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                                                >
                                                    Profile
                                                </Link>
                                                <Link
                                                    href="/dashboard/account/company"
                                                    className="block px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                                                >
                                                    Company Details
                                                </Link>
                                                <Link
                                                    href="/dashboard/account/security"
                                                    className="block px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                                                >
                                                    Security
                                                </Link>
                                                <Link
                                                    href="/logout"
                                                    method="post"
                                                    as="button"
                                                    className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-red-600 transition hover:bg-slate-100 dark:text-red-400 dark:hover:bg-white/5"
                                                >
                                                    <LogOut className="h-4 w-4" />
                                                    Logout
                                                </Link>
                                            </>
                                        ) : (
                                            <>
                                                <Link
                                                    href="/login"
                                                    className="block px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                                                >
                                                    Login
                                                </Link>
                                                <Link
                                                    href="/register"
                                                    className="block px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                                                >
                                                    Register
                                                </Link>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </header>

                    <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
