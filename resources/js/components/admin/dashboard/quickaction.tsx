import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import SectionCard from './sectioncard';

interface QuickActionItem {
    label: string;
    href: string;
}

export default function QuickActions() {
    const actions: QuickActionItem[] = [
        { label: 'Add Product', href: '/admin/products/create' },
        { label: 'Add Manufacturer', href: '/admin/manufacturers/create' },
        { label: 'Add Category', href: '/admin/categories/create' },
        { label: 'View Products', href: '/admin/products' },
        { label: 'View Manufacturers', href: '/admin/manufacturers' },
        { label: 'Manage Categories', href: '/admin/categories' },
    ];

    return (
        <SectionCard
            title="Quick Actions"
            description="Jump straight into the most common admin tasks."
            className="xl:col-span-5"
        >
            <div className="grid gap-3 sm:grid-cols-2">
                {actions.map((action) => (
                    <Link
                        key={action.label}
                        href={action.href}
                        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium text-slate-800 transition hover:border-cyan-200 hover:bg-cyan-50 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-cyan-500/30 dark:hover:bg-cyan-500/10 dark:hover:text-cyan-300"
                    >
                        <span>{action.label}</span>
                        <ChevronRight className="h-4 w-4" />
                    </Link>
                ))}
            </div>
        </SectionCard>
    );
}
