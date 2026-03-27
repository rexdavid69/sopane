import { usePage, Link } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import LazyImage from '@/components/lazy-images';
import PublicLayout from '@/layouts/frontend/publiclayout';

interface Manufacturer {
    id: number;
    name: string;
    logo?: string;
    country?: string;
    product_count?: number;
}

interface PageProps {
    manufacturers: Manufacturer[];
    [key: string]: any;
}

export default function ManufacturersPage() {
    const { props } = usePage<PageProps>();
    const [q, setQ] = useState('');

    const APP_URL =
        (import.meta.env.VITE_APP_URL as string) || window.location.origin;
    const getImageUrl = (path?: string) => {
        if (!path) return '';
        if (/^https?:\/\//i.test(path)) return path;
        const clean = path.replace(/^\/+/, '').replace(/^storage\//, '');
        return `${APP_URL}/storage/${clean}`;
    };

    const manufacturers = useMemo(() => {
        let list = (props.manufacturers || [])
            .filter((m) => m?.name)
            .sort((a, b) => a.name.localeCompare(b.name));
        if (q.trim()) {
            const query = q.toLowerCase();
            list = list.filter((m) => m.name.toLowerCase().includes(query));
        }
        return list;
    }, [props.manufacturers, q]);

    return (
        <PublicLayout>
            {/* Banner */}
            <section className="bg-linear-to-r from-cyan-500 to-blue-500 py-20 text-white dark:from-gray-800 dark:to-gray-900">
                <div className="mx-auto max-w-7xl px-6 text-center md:text-left">
                    <h1 className="text-5xl font-extrabold drop-shadow-md">
                        Manufacturers
                    </h1>
                    <p className="mt-3 text-lg drop-shadow-sm">
                        Explore all manufacturers and check out their products.
                    </p>

                    {/* Search */}
                    <div className="relative mx-auto mt-6 max-w-sm md:mx-0">
                        <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-white/70" />
                        <input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Search manufacturers…"
                            className="w-full rounded-2xl bg-white/20 py-3 pr-4 pl-10 text-white placeholder-white/70 shadow-sm backdrop-blur-md transition outline-none focus:ring-2 focus:ring-white/50 dark:bg-gray-800/30 dark:text-white"
                        />
                    </div>
                </div>
            </section>

            {/* Floating Logos Grid */}
            <section className="py-16">
                <div className="mx-auto max-w-7xl px-6">
                    {manufacturers.length === 0 ? (
                        <div className="text-center text-slate-600 dark:text-gray-300">
                            No manufacturers found.
                        </div>
                    ) : (
                        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {manufacturers.map((m) => {
                                const logo = getImageUrl(m.logo);
                                return (
                                    <Link
                                        key={m.id}
                                        href={`/manufacturer/${m.id}/products`}
                                        className="group relative rounded-2xl border border-transparent bg-transparent p-6 transition hover:shadow-lg"
                                    >
                                        <div className="flex flex-col items-center text-center">
                                            {/* Logo floating with shadow */}
                                            {logo ? (
                                                <LazyImage
                                                    src={logo}
                                                    alt={m.name}
                                                    className="h-28 w-auto object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-28 w-28 items-center justify-center text-sm text-slate-400 dark:text-gray-400">
                                                    No logo
                                                </div>
                                            )}

                                            {/* Name */}
                                            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                                                {m.name}
                                            </h3>

                                            {/* Optional Country or Count */}
                                            {m.country && (
                                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
                                                    {m.country}
                                                </p>
                                            )}
                                            {m.product_count !== undefined && (
                                                <p className="mt-1 text-sm text-cyan-600 dark:text-cyan-400">
                                                    {m.product_count} products
                                                </p>
                                            )}
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
