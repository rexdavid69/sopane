
import { Link } from '@inertiajs/react';
import {
    Bell,
    Boxes,
    ClipboardList,
    FolderTree,
    Package,
    ShoppingCart,
    Users,
} from 'lucide-react';
import QuickActions from '@/components/admin/dashboard/quickaction';
import RecentActivity from '@/components/admin/dashboard/recentactivity';
import RecentOrders from '@/components/admin/dashboard/recentorders';
import RecentProducts from '@/components/admin/dashboard/recentproducts';
import PageHeader from '@/components/admin/pageheader';
import StatCard from '@/components/admin/statcard';
import AdminLayout from '@/layouts/admin/adminlayout';

interface Stats {
    products: number;
    manufacturers: number;
    categories: number;
    users: number;
    orders: number;
    requests: number;
    notifications: number;
}

interface ActivityItem {
    id: string | number;
    title: string;
    meta: string;
    type:
        | 'order'
        | 'user'
        | 'product'
        | 'category'
        | 'manufacturer'
        | 'notification';
    href?: string;
}

interface ProductItem {
    id: number | string;
    name: string;
    category?: string | null;
    manufacturer?: string | null;
    href?: string;
}

interface OrderItem {
    id: number | string;
    number: string;
    customer: string;
    status: string;
    href?: string;
}

interface Props {
    stats: Stats;
    recentActivity?: ActivityItem[];
    recentProducts?: ProductItem[];
    recentOrders?: OrderItem[];
}

interface StatItem {
    label: string;
    value: number;
    icon: React.ReactNode;
    href?: string;
}

const numberFormatter = new Intl.NumberFormat();

function formatNumber(value: number) {
    return numberFormatter.format(value ?? 0);
}

export default function Dashboard({
    stats,
    recentActivity = [],
    recentProducts = [],
    recentOrders = [],
}: Props) {
    const statItems: StatItem[] = [
        {
            label: 'Products',
            value: stats.products,
            icon: <Package className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />,
            href: '/admin/products',
        },
        {
            label: 'Manufacturers',
            value: stats.manufacturers,
            icon: <Boxes className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />,
            href: '/admin/manufacturers',
        },
        {
            label: 'Categories',
            value: stats.categories,
            icon: <FolderTree className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />,
            href: '/admin/categories',
        },
        {
            label: 'Users',
            value: stats.users,
            icon: <Users className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />,
        },
        {
            label: 'Orders',
            value: stats.orders,
            icon: <ShoppingCart className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />,
        },
        {
            label: 'Requests',
            value: stats.requests,
            icon: <ClipboardList className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />,
        },
        {
            label: 'Notifications',
            value: stats.notifications,
            icon: <Bell className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />,
        },
    ];

    return (
        <AdminLayout title="Dashboard">
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin"
                    title="Dashboard"
                    description="A focused overview of the platform, recent activity, and the fastest paths to action."
                    actions={
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/admin/products/create"
                                className="inline-flex items-center rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                            >
                                Add Product
                            </Link>

                            <Link
                                href="/admin/manufacturers/create"
                                className="inline-flex items-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                Add Manufacturer
                            </Link>
                        </div>
                    }
                />

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-7">
                    {statItems.map((item) => {
                        const card = (
                            <StatCard
                                title={item.label}
                                value={formatNumber(item.value)}
                                icon={item.icon}
                            />
                        );

                        return item.href ? (
                            <Link key={item.label} href={item.href} className="block">
                                {card}
                            </Link>
                        ) : (
                            <div key={item.label}>{card}</div>
                        );
                    })}
                </div>

                <div className="grid gap-6 xl:grid-cols-12">
                    <RecentActivity items={recentActivity} />
                    <QuickActions />
                </div>

                <div className="grid gap-6 xl:grid-cols-12">
                    <RecentProducts items={recentProducts} />
                    <RecentOrders items={recentOrders} />
                </div>
            </div>
        </AdminLayout>
    );
}
