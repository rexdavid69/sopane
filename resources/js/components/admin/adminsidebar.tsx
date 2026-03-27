/* eslint-disable react-hooks/set-state-in-effect */
import { Link, usePage } from '@inertiajs/react';
import {
    Bell,
    Building2,
    ChevronDown,
    ClipboardList,
    Grid2x2,
    LayoutDashboard,
    Package,
    PanelLeftClose,
    PanelLeftOpen,
    ShoppingCart,
    Users,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

const primaryNavItems = [
    { title: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { title: 'Products', href: '/admin/products', icon: Package },
    { title: 'Users', href: '/admin/users', icon: Users },
    { title: 'Orders', href: '/admin/orders', icon: ShoppingCart },
    { title: 'Requests', href: '/admin/requests', icon: ClipboardList },
    { title: 'Notifications', href: '/admin/notifications', icon: Bell },
];

const manufacturerSubItems = [
    { title: 'Categories', href: '/admin/categories', icon: Grid2x2 },
];

export default function AdminSidebar() {
    const { url } = usePage();
    const [collapsed, setCollapsed] = useState(false);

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
        if (isManufacturersSectionActive) {
            setManufacturersOpen(true);
        }
    }, [isManufacturersSectionActive]);

    const widthClass = collapsed ? 'lg:w-24' : 'lg:w-72';

    return (
        <aside
            className={`hidden border-r border-slate-200 bg-white transition-all duration-300 dark:border-slate-800 dark:bg-slate-900 lg:block ${widthClass}`}
        >
            <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 dark:border-slate-800">
                    <Link
                        href="/admin/dashboard"
                        className="flex items-center gap-3 overflow-hidden"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-600 text-white shadow-sm">
                            <span className="text-sm font-bold">S</span>
                        </div>

                        {!collapsed && (
                            <div>
                               
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                    Admin Panel
                                </h2>
                            </div>
                        )}
                    </Link>

                    <button
                        type="button"
                        onClick={() => setCollapsed((prev) => !prev)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        aria-label={
                            collapsed ? 'Expand sidebar' : 'Collapse sidebar'
                        }
                        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        {collapsed ? (
                            <PanelLeftOpen className="h-5 w-5" />
                        ) : (
                            <PanelLeftClose className="h-5 w-5" />
                        )}
                    </button>
                </div>

                <div className="px-3 py-4">
                    <nav className="space-y-1">
                        {primaryNavItems.slice(0, 2).map((item) => {
                            const Icon = item.icon;
                            const active = url.startsWith(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition ${
                                        active
                                            ? 'bg-cyan-600 text-white shadow-sm'
                                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                                    } ${collapsed ? 'justify-center' : ''}`}
                                    title={collapsed ? item.title : undefined}
                                >
                                    <Icon className="h-5 w-5 shrink-0" />
                                    {!collapsed && <span>{item.title}</span>}
                                </Link>
                            );
                        })}

                        <div className="space-y-1">
                            <Link
                                href="/admin/manufacturers"
                                className={`group flex w-full items-center rounded-2xl px-3 py-3 text-sm font-medium transition ${
                                    isManufacturersSectionActive
                                        ? 'bg-cyan-600 text-white shadow-sm'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                                } ${collapsed ? 'justify-center' : 'justify-between'}`}
                                title={collapsed ? 'Manufacturers' : undefined}
                            >
                                <span className="flex items-center gap-3">
                                    <Building2 className="h-5 w-5 shrink-0" />
                                    {!collapsed && <span>Manufacturers</span>}
                                </span>

                                {!collapsed && (
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            setManufacturersOpen((prev) => !prev);
                                        }}
                                        className="rounded-md p-1 hover:bg-white/10"
                                        aria-label="Toggle manufacturers submenu"
                                    >
                                        <ChevronDown
                                            className={`h-4 w-4 transition-transform ${
                                                manufacturersOpen
                                                    ? 'rotate-180'
                                                    : ''
                                            }`}
                                        />
                                    </button>
                                )}
                            </Link>

                            {!collapsed && manufacturersOpen && (
                                <div className="ml-4 space-y-1 border-l border-slate-200 pl-3 dark:border-slate-700">
                                    {manufacturerSubItems.map((item) => {
                                        const Icon = item.icon;
                                        const active = url.startsWith(item.href);

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                                                    active
                                                        ? 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300'
                                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                                                }`}
                                            >
                                                <Icon className="h-4 w-4 shrink-0" />
                                                <span>{item.title}</span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {primaryNavItems.slice(2).map((item) => {
                            const Icon = item.icon;
                            const active = url.startsWith(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition ${
                                        active
                                            ? 'bg-cyan-600 text-white shadow-sm'
                                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                                    } ${collapsed ? 'justify-center' : ''}`}
                                    title={collapsed ? item.title : undefined}
                                >
                                    <Icon className="h-5 w-5 shrink-0" />
                                    {!collapsed && <span>{item.title}</span>}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

            </div>
        </aside>
    );
}