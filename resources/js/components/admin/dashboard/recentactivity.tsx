import { Link } from '@inertiajs/react';
import {
    Bell,
    Boxes,
    ClipboardList,
    FolderTree,
    Package,
    ShoppingCart,
    UserPlus,
} from 'lucide-react';
import SectionCard from './sectioncard';

type ActivityType =
    | 'order'
    | 'user'
    | 'product'
    | 'category'
    | 'manufacturer'
    | 'notification';

interface ActivityItem {
    id: string | number;
    title: string;
    meta: string;
    type: ActivityType;
    href?: string;
}

interface RecentActivityProps {
    items: ActivityItem[];
}

function getActivityIcon(type: ActivityType) {
    switch (type) {
        case 'order':
            return ShoppingCart;
        case 'user':
            return UserPlus;
        case 'product':
            return Package;
        case 'category':
            return FolderTree;
        case 'manufacturer':
            return Boxes;
        case 'notification':
            return Bell;
        default:
            return ClipboardList;
    }
}

export default function RecentActivity({ items }: RecentActivityProps) {
    return (
        <SectionCard
            title="Recent Activity"
            description="Latest platform actions and changes."
            className="xl:col-span-7"
            action={
                <button
                    type="button"
                    className="text-sm font-medium text-cyan-600 hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                    View all
                </button>
            }
        >
            {items.length ? (
                <div className="space-y-4">
                    {items.map((item) => {
                        const Icon = getActivityIcon(item.type);

                        const content = (
                            <div className="flex items-start gap-4 rounded-2xl border border-slate-100 p-4 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/70">
                                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                    <Icon className="h-5 w-5" />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                                        {item.title}
                                    </p>
                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                        {item.meta}
                                    </p>
                                </div>
                            </div>
                        );

                        return item.href ? (
                            <Link
                                key={item.id}
                                href={item.href}
                                className="block"
                            >
                                {content}
                            </Link>
                        ) : (
                            <div key={item.id}>{content}</div>
                        );
                    })}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 px-4 py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    No recent activity yet.
                </div>
            )}
        </SectionCard>
    );
}
