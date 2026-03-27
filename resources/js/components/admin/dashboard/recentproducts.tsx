
import { Link } from '@inertiajs/react';
import SectionCard from './sectioncard';

interface ProductItem {
    id: number | string;
    name: string;
    category?: string | null;
    manufacturer?: string | null;
    href?: string;
}

interface RecentProductsProps {
    items: ProductItem[];
}

export default function RecentProducts({ items }: RecentProductsProps) {
    return (
        <SectionCard
            title="Recent Products"
            description="Newest additions to the catalog."
            className="xl:col-span-6"
            action={
                <Link
                    href="/admin/products"
                    className="text-sm font-medium text-cyan-600 hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                    View all
                </Link>
            }
        >
            {items.length ? (
                <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
                    <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
                        <span>Product</span>
                        <span>Category</span>
                        <span>Manufacturer</span>
                    </div>

                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                        {items.map((product) => {
                            const row = (
                                <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-4 px-4 py-4 text-sm">
                                    <span className="font-medium text-slate-900 dark:text-white">
                                        {product.name}
                                    </span>
                                    <span className="text-slate-500 dark:text-slate-400">
                                        {product.category || '—'}
                                    </span>
                                    <span className="text-slate-500 dark:text-slate-400">
                                        {product.manufacturer || '—'}
                                    </span>
                                </div>
                            );

                            return product.href ? (
                                <Link
                                    key={product.id}
                                    href={product.href}
                                    className="block transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
                                >
                                    {row}
                                </Link>
                            ) : (
                                <div key={product.id}>{row}</div>
                            );
                        })}
                    </div>
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 px-4 py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    No recent products yet.
                </div>
            )}
        </SectionCard>
    );
}
