import { Link, router, usePage } from '@inertiajs/react';
import { X, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import LazyImage from '@/components/lazy-images';
import Publiclayout from '@/layouts/frontend/publiclayout';

interface Product {
    id: number;
    name: string;
    description?: string;
    image?: string;
    sku?: string;
    mpn?: string;
    manufacturer?: {
        id: number;
        name: string;
        logo?: string;
    };
    category?: {
        name: string;
    };
    specifications?: any[];
    features?: (string | { feature: string })[];
}

type GroupedCategories = Record<string, Record<string, Product[]>>;

interface PageProps {
    products: {
        data: Product[];
        links: any[];
        meta: any;
    };
    [key: string]: unknown;
}

export default function ProductsIndex() {
    const { products } = usePage<PageProps>().props;

    const productsData: Product[] = useMemo(() => products?.data ?? [], [products]);

    const [q, setQ] = useState('');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [activeTab, setActiveTab] = useState<'specs' | 'features'>('specs');
    const [modalOpen, setModalOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const APP_URL = useMemo(
        () => (import.meta.env.VITE_APP_URL as string) || window.location.origin,
        [],
    );

    const getImageUrl = (path?: string) => {
        if (!path) return '';
        if (/^https?:\/\//i.test(path)) return path;
        const clean = path.replace(/^\/+/, '').replace(/^storage\//, '');
        return `${APP_URL}/storage/${clean}`;
    };

    const groupedProducts = useMemo(() => {
        const groups: GroupedCategories = {};

        productsData.forEach((p: Product) => {
            const category = p.category?.name || 'Uncategorized';
            const manufacturer = p.manufacturer?.name || 'Other';

            if (!groups[category]) groups[category] = {};
            if (!groups[category][manufacturer]) groups[category][manufacturer] = [];

            groups[category][manufacturer].push(p);
        });

        return groups;
    }, [productsData]);

    const filteredGrouped = useMemo(() => {
        const query = q.trim().toLowerCase();

        if (!query) return groupedProducts;

        const out: GroupedCategories = {};

        for (const [catName, manufacturers] of Object.entries(groupedProducts)) {
            const newManufacturers: Record<string, Product[]> = {};

            for (const [manName, products] of Object.entries(manufacturers)) {
                const filtered = products.filter((p: Product) => {
                    const hay = [
                        p.name,
                        p.description,
                        p.sku || '',
                        p.mpn || '',
                        p.manufacturer?.name || '',
                    ]
                        .join(' ')
                        .toLowerCase();

                    return hay.includes(query);
                });

                if (filtered.length) newManufacturers[manName] = filtered;
            }

            if (Object.keys(newManufacturers).length) out[catName] = newManufacturers;
        }

        return out;
    }, [groupedProducts, q]);

    const hasProducts = Object.keys(filteredGrouped).length > 0;

    useEffect(() => {
        if (!modalOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setModalOpen(false);
        };

        window.addEventListener('keydown', onKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [modalOpen]);

    const handleAddToCart = (productId: number) => {
        router.post('/cart', {
            product_id: productId,
            quantity: 1,
        });
    };

    return (
        <Publiclayout>
            <section className="bg-slate-50 py-14 dark:bg-gray-900">
                <div className="mx-auto max-w-7xl px-6 text-center">
                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
                        All Products
                    </h1>

                    <p className="mt-4 text-slate-600 dark:text-slate-400">
                        Browse our full catalogue of marine communication and navigation equipment.
                    </p>
                </div>
            </section>

            <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-12 lg:flex-row">
                <aside className="w-full lg:w-1/4">
                    <div className="mb-4 lg:hidden">
                        <button
                            onClick={() => setSidebarOpen((prev) => !prev)}
                            className="w-full rounded-lg bg-cyan-600 py-2 font-semibold text-white"
                        >
                            {sidebarOpen ? 'Hide Filters' : 'Show Filters'}
                        </button>
                    </div>

                    <div
                        className={`${sidebarOpen ? 'block' : 'hidden'} sticky top-24 space-y-6 lg:block`}
                    >
                        <div className="relative">
                            <input
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="Search products..."
                                className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-10"
                            />
                            <Search className="absolute top-2.5 left-3 h-5 w-5 text-slate-400" />
                        </div>

                        <div>
                            <h3 className="mb-2 text-lg font-semibold">Categories</h3>

                            <ul className="space-y-2 text-sm">
                                {Object.entries(groupedProducts).map(([catName, subcats]) => (
                                    <li key={catName}>
                                        <button
                                            onClick={() =>
                                                document
                                                    .getElementById(catName)
                                                    ?.scrollIntoView({ behavior: 'smooth' })
                                            }
                                            className="hover:text-cyan-600"
                                        >
                                            {catName} ({Object.values(subcats).flat().length})
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </aside>

                <main className="flex-1">
                    <div className="mb-10 flex flex-wrap gap-3">
                        {Object.keys(groupedProducts).map((cat) => (
                            <button
                                key={cat}
                                onClick={() =>
                                    document
                                        .getElementById(cat)
                                        ?.scrollIntoView({ behavior: 'smooth' })
                                }
                                className="rounded-full border px-4 py-2 text-sm hover:bg-cyan-50"
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {!hasProducts ? (
                        <div className="py-20 text-center">
                            <Search className="mx-auto mb-4 h-8 w-8 text-slate-400" />
                            <p className="text-slate-600">No products match your search.</p>
                        </div>
                    ) : (
                        Object.entries(filteredGrouped).map(([categoryName, manufacturers]) => (
                            <div
                                key={categoryName}
                                id={categoryName}
                                className="mb-16"
                            >
                                <h2 className="mb-10 text-3xl font-bold text-slate-900 dark:text-white">
                                    {categoryName}
                                </h2>

                                {Object.entries(manufacturers).map(
                                    ([manufacturerName, products]) => (
                                        <div
                                            key={manufacturerName}
                                            className="mb-12"
                                        >
                                            <div className="mb-6 flex items-center gap-3 border-b pb-3">
                                                {products[0]?.manufacturer?.logo && (
                                                    <img
                                                        src={getImageUrl(
                                                            products[0].manufacturer?.logo,
                                                        )}
                                                        className="h-8 object-contain"
                                                    />
                                                )}

                                                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">
                                                    {manufacturerName}
                                                </h3>

                                                <span className="text-sm text-slate-500">
                                                    ({products.length})
                                                </span>
                                            </div>

                                            <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                                                {products.slice(0, 15).map((p: Product) => {
                                                    const img = getImageUrl(p.image);

                                                    return (
                                                        <div
                                                            key={p.id}
                                                            className="group flex flex-col items-center text-center transition hover:-translate-y-2"
                                                        >
                                                            <div className="relative mb-4 flex h-48 w-full items-center justify-center">
                                                                {img ? (
                                                                    <LazyImage
                                                                        src={img}
                                                                        alt={p.name}
                                                                        className="max-h-44 object-contain transition group-hover:scale-110"
                                                                    />
                                                                ) : (
                                                                    <div className="text-sm text-gray-400">
                                                                        No image
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                                                                {p.name}
                                                            </h4>

                                                            {p.mpn && (
                                                                <p className="text-xs text-slate-400">
                                                                    Model: {p.mpn}
                                                                </p>
                                                            )}

                                                            <button
                                                                onClick={() => {
                                                                    setSelectedProduct(p);
                                                                    setModalOpen(true);
                                                                }}
                                                                className="mt-4 rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-gray-800"
                                                            >
                                                                View Details
                                                            </button>
                                                        </div>
                                                    );
                                                })}
                                            </div>

                                            {products.length > 15 &&
                                                products[0]?.manufacturer && (
                                                    <div className="mt-6 flex justify-center">
                                                        <Link
                                                            href={`/manufacturer/${products[0].manufacturer.id}/products`}
                                                            className="flex w-full max-w-md items-center justify-between gap-4 rounded-xl border border-cyan-600 bg-white px-6 py-4 text-cyan-600 shadow-lg transition hover:bg-cyan-600 hover:text-white dark:border-cyan-400 dark:bg-gray-900 dark:hover:bg-cyan-500"
                                                        >
                                                            <div className="flex flex-col">
                                                                <span className="text-lg font-semibold">
                                                                    {manufacturerName}
                                                                </span>
                                                                <span className="text-sm text-gray-500 dark:text-gray-200">
                                                                    {products.length} products available
                                                                </span>
                                                            </div>

                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                className="h-5 w-5"
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke="currentColor"
                                                            >
                                                                <path
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                    strokeWidth={2}
                                                                    d="M9 5l7 7-7 7"
                                                                />
                                                            </svg>
                                                        </Link>
                                                    </div>
                                                )}
                                        </div>
                                    ),
                                )}
                            </div>
                        ))
                    )}
                </main>
            </div>

            {modalOpen && selectedProduct && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
                    onClick={() => setModalOpen(false)}
                >
                    <div
                        className="relative w-full max-w-6xl rounded-2xl bg-white/50 shadow-2xl backdrop-blur-md dark:bg-gray-900/50"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setModalOpen(false)}
                            className="absolute top-6 right-6 rounded-full p-2 transition hover:bg-slate-100 dark:hover:bg-gray-800"
                        >
                            <X className="h-5 w-5 text-slate-700 dark:text-slate-200" />
                        </button>

                        <div className="grid max-h-[80vh] gap-10 overflow-y-auto p-8 md:grid-cols-2">
                            <div className="flex items-center justify-center">
                                {selectedProduct.image && (
                                    <img
                                        src={getImageUrl(selectedProduct.image)}
                                        alt={selectedProduct.name}
                                        className="max-h-105 object-contain drop-shadow-[0_40px_30px_rgba(0,0,0,0.35)]"
                                    />
                                )}
                            </div>

                            <div className="flex flex-col">
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {selectedProduct.name}
                                </h2>

                                <p className="mt-3 text-slate-800 dark:text-slate-300">
                                    {selectedProduct.description || 'No description available.'}
                                </p>

                                <div className="mt-6 flex gap-6 border-b border-slate-300 dark:border-gray-700">
                                    <button
                                        onClick={() => setActiveTab('specs')}
                                        className={`pb-2 text-sm font-semibold ${
                                            activeTab === 'specs'
                                                ? 'border-b-2 border-cyan-600 text-cyan-600 dark:text-cyan-300'
                                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white'
                                        }`}
                                    >
                                        Specifications
                                    </button>

                                    <button
                                        onClick={() => setActiveTab('features')}
                                        className={`pb-2 text-sm font-semibold ${
                                            activeTab === 'features'
                                                ? 'border-b-2 border-cyan-600 text-cyan-600 dark:text-cyan-300'
                                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white'
                                        }`}
                                    >
                                        Features
                                    </button>
                                </div>

                                <div className="mt-4 flex-1">
                                    {activeTab === 'specs' ? (
                                        selectedProduct.specifications &&
                                        selectedProduct.specifications.length ? (
                                            selectedProduct.specifications.map((spec: any) => (
                                                <div
                                                    key={spec.id}
                                                    className="flex justify-between border-b border-slate-200 py-2 text-sm dark:border-gray-800"
                                                >
                                                    <span className="font-medium text-slate-900 dark:text-slate-200">
                                                        {spec.key}
                                                    </span>
                                                    <span className="text-slate-800 dark:text-slate-400">
                                                        {spec.value}
                                                    </span>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-sm text-slate-700 dark:text-slate-400">
                                                No specifications available.
                                            </p>
                                        )
                                    ) : selectedProduct.features &&
                                      selectedProduct.features.length ? (
                                        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-800 dark:text-slate-400">
                                            {selectedProduct.features.map((f: any, i: number) => (
                                                <li key={i}>
                                                    {typeof f === 'object'
                                                        ? f.feature
                                                        : String(f)}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-sm text-slate-700 dark:text-slate-400">
                                            No features available.
                                        </p>
                                    )}
                                </div>

                                <button
                                    onClick={() => handleAddToCart(selectedProduct.id)}
                                    className="mt-8 w-full rounded-xl border border-white/30 bg-white/20 px-6 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-white/30 hover:shadow-xl dark:border-gray-700/30 dark:bg-gray-800/30 dark:hover:bg-gray-800/50"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed right-6 bottom-6 rounded-full bg-cyan-600 p-3 text-white shadow-lg"
            >
                ↑
            </button>
        </Publiclayout>
    );
}
