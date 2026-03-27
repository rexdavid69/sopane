
import { router, usePage } from '@inertiajs/react';
import { AlertCircle, CheckCircle, X, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import LazyImage from '@/components/lazy-images';
import Publiclayout from '@/layouts/frontend/publiclayout';

interface Manufacturer {
    id: number;
    name: string;
    logo?: string;
    description?: string;
}

interface Product {
    id: number;
    name: string;
    description?: string;
    price: number | null;
    image?: string;
    stock: number;
    sku?: string;
    mpn?: string;

    category?: {
        name: string;
    };

    manufacturerCategory?: {
        name: string;
        sort_priority?: number;
    };

    specifications?: any[];
    features?: (string | { feature: string })[];
}

type GroupedCategories = Record<string, Record<string, Product[]>>;

type Feedback = { type: 'success' | 'error'; message: string } | null;

export default function ManufacturerProducts() {
    const { manufacturer, categories } = usePage<{
        manufacturer: Manufacturer;
        categories: GroupedCategories;
    }>().props;

    const [q, setQ] = useState('');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(
        null,
    );
    const [activeTab, setActiveTab] = useState<'specs' | 'features'>('specs');
    const [modalOpen, setModalOpen] = useState(false);
    const [feedback, setFeedback] = useState<Feedback>(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const APP_URL =
        (import.meta.env.VITE_APP_URL as string) || window.location.origin;

    const getImageUrl = (path?: string) => {
        if (!path) return '';
        if (/^https?:\/\//i.test(path)) return path;
        const clean = path.replace(/^\/+/, '').replace(/^storage\//, '');
        return `${APP_URL}/storage/${clean}`;
    };

    /* ---------------- Modal scroll lock ---------------- */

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

    /* ---------------- Add to cart ---------------- */
const handleAddToCart = (product: Product) => {
    if (!product?.id) {
        setFeedback({
            type: 'error',
            message: 'Invalid product.',
        });
        return;
    }

    router.post(
        '/cart',
        {
            product_id: product.id,
            quantity: 1,
        },
        {
            preserveScroll: true,
            preserveState: true,
            onSuccess: (page) => {
                const flash = (page.props as any)?.flash;

                if (flash?.error) {
                    setFeedback({
                        type: 'error',
                        message: flash.error,
                    });
                    setTimeout(() => setFeedback(null), 2500);
                    return;
                }

                setFeedback({
                    type: 'success',
                    message: flash?.success || 'Added to cart!',
                });
                setTimeout(() => setFeedback(null), 2500);
            },
            onError: (errors) => {
                const firstError =
                    Object.values(errors || {}).flat()[0] ||
                    'Failed to add item to cart.';

                setFeedback({
                    type: 'error',
                    message: String(firstError),
                });
                setTimeout(() => setFeedback(null), 2500);
            },
        },
    );
};
    /* ---------------- Search filtering ---------------- */

    const filteredGrouped = useMemo(() => {
        const query = q.trim().toLowerCase();

        if (!query) return categories;

        const out: GroupedCategories = {};

        for (const [categoryName, subcats] of Object.entries(
            categories || {},
        )) {
            const newSubcats: Record<string, Product[]> = {};

            for (const [subName, products] of Object.entries(subcats)) {
                const list = Array.isArray(products) ? products : [];

                const filtered = list.filter((p) => {
                    const hay = [
                        p.name,
                        p.description,
                        p.sku || '',
                        p.mpn || '',
                    ]
                        .join(' ')
                        .toLowerCase();

                    return hay.includes(query);
                });

                if (filtered.length) newSubcats[subName] = filtered;
            }

            if (Object.keys(newSubcats).length) out[categoryName] = newSubcats;
        }

        return out;
    }, [categories, q]);

    const hasProducts = Object.keys(filteredGrouped || {}).length > 0;

    return (
        <Publiclayout>
            {/* HEADER */}

            {manufacturer && (
                <section className="bg-slate-50 py-14 dark:bg-gray-900">
                    <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center">
                        {manufacturer.logo && (
                            <LazyImage
                                src={getImageUrl(manufacturer.logo)}
                                alt={manufacturer.name}
                                className="h-20 w-auto object-contain"
                            />
                        )}

                        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
                            {manufacturer.name}
                        </h1>

                        <p className="max-w-3xl text-slate-600 dark:text-slate-400">
                            {manufacturer.description ||
                                `Browse products by ${manufacturer.name}.`}
                        </p>
                    </div>
                </section>
            )}

            {/* CONTENT */}

            <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-12 lg:flex-row">
                {/* SIDEBAR */}

                <aside className="w-full lg:w-1/4">
                    {/* Mobile toggle button */}
                    <div className="mb-4 lg:hidden">
                        <button
                            onClick={() => setSidebarOpen((prev) => !prev)}
                            className="w-full rounded-lg bg-cyan-600 py-2 font-semibold text-white shadow hover:bg-cyan-700"
                        >
                            {sidebarOpen ? 'Hide Filters' : 'Show Filters'}
                        </button>
                    </div>
                    {/* Sidebar content */}
                    <div
                        className={`${sidebarOpen ? 'block' : 'hidden'} sticky top-24 space-y-6 lg:block`}
                    >
                        {/* Search */}
                        <div className="relative">
                            <input
                                type="text"
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="Search products..."
                                className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-10 text-sm shadow-sm placeholder:text-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 dark:border-gray-700 dark:bg-gray-800 dark:text-slate-200 dark:placeholder:text-slate-400"
                            />
                            <Search className="absolute top-2.5 left-3 h-5 w-5 text-slate-400" />
                        </div>
                        {/* Categories */}
                        <div>
                            <h3 className="mb-2 text-lg font-semibold text-slate-800 dark:text-white">
                                Categories
                            </h3>
                            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                                {Object.entries(categories || {}).map(
                                    ([catName, subcats]) => (
                                        <li key={catName}>
                                            <details>
                                                <summary className="cursor-pointer font-medium hover:text-cyan-600 dark:hover:text-cyan-400">
                                                    {catName}
                                                </summary>
                                                <ul className="mt-1 ml-4 space-y-1">
                                                    {Object.keys(subcats).map(
                                                        (subName) => (
                                                            <li key={subName}>
                                                                <button
                                                                    onClick={() => {
                                                                        const el =
                                                                            document.getElementById(
                                                                                subName,
                                                                            ) ||
                                                                            document.getElementById(
                                                                                catName,
                                                                            );
                                                                        if (el)
                                                                            el.scrollIntoView(
                                                                                {
                                                                                    behavior:
                                                                                        'smooth',
                                                                                },
                                                                            );
                                                                    }}
                                                                    className="text-left text-sm hover:text-cyan-500 dark:hover:text-cyan-400"
                                                                >
                                                                    {subName}
                                                                </button>
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            </details>
                                        </li>
                                    ),
                                )}
                            </ul>
                        </div>
                        {/* Manufacturer Info */}
                        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                            <h4 className="mb-2 font-semibold text-slate-800 dark:text-white">
                                {manufacturer?.name}
                            </h4>
                            {manufacturer?.description && (
                                <p className="line-clamp-3 text-sm text-slate-600 dark:text-slate-400">
                                    {manufacturer.description}
                                </p>
                            )}
                        </div>
                    </div>
                </aside>

                {/* PRODUCTS */}
                <main className="flex-1">
                    {!hasProducts ? (
                        <div className="text-center text-slate-600">
                            No products found.
                        </div>
                    ) : (
                        <>
                            {Object.entries(filteredGrouped || {}).map(
                                ([categoryName, subcats]) => (
                                    <div
                                        key={categoryName}
                                        id={categoryName}
                                        className="mb-12"
                                    >
                                        <h2 className="mb-6 text-2xl font-bold">
                                            {categoryName}
                                        </h2>

                                        {Object.entries(subcats).map(
                                            ([subName, products]) => (
                                                <div
                                                    key={subName}
                                                    id={
                                                        subName !== 'All'
                                                            ? subName
                                                            : categoryName
                                                    }
                                                    className="mb-10"
                                                >
                                                    {subName !== 'All' && (
                                                        <h3 className="mb-4 text-xl font-semibold">
                                                            {subName}
                                                        </h3>
                                                    )}
                                                    <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                                                        {products.map((p) => (
                                                            <div
                                                                key={p.id}
                                                                className="group flex flex-col items-center text-center"
                                                            >
                                                                {/* Floating Product Image Container */}
                                                                <div className="relative mb-4 flex h-48 w-full items-center justify-center">
                                                                    <div className="absolute inset-0 rounded-full bg-cyan-400/20 opacity-0 blur-3xl transition group-hover:opacity-100"></div>

                                                                    {p.image ? (
                                                                        <LazyImage
                                                                            src={getImageUrl(
                                                                                p.image,
                                                                            )}
                                                                            alt={
                                                                                p.name
                                                                            }
                                                                            className="relative z-10 max-h-44 w-auto object-contain drop-shadow-[0_35px_25px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110"
                                                                        />
                                                                    ) : (
                                                                        <div className="text-sm text-gray-400">
                                                                            No
                                                                            image
                                                                        </div>
                                                                    )}
                                                                </div>

                                                                {/* Name */}
                                                                <h4 className="mb-6 text-sm font-bold text-slate-900 dark:text-white">
                                                                    {p.name}
                                                                </h4>

                                                                {/* View Details Button */}
                                                                <button
                                                                    onClick={() => {
                                                                        setSelectedProduct(
                                                                            p,
                                                                        );
                                                                        setModalOpen(
                                                                            true,
                                                                        );
                                                                    }}
                                                                    className="mt-auto rounded-lg border border-white/30 bg-white/20 px-4 py-2 text-sm font-semibold text-black backdrop-blur-md transition hover:bg-white/30 dark:border-gray-700/30 dark:bg-gray-800/30 dark:text-white dark:hover:bg-gray-800/50"
                                                                >
                                                                    View Details
                                                                </button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                ),
                            )}
                        </>
                    )}
                </main>
            </div>
            {/* ================= MODAL ================= */}
            {modalOpen && selectedProduct && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
                    onClick={() => setModalOpen(false)}
                >
                    <div
                        className="relative w-full max-w-6xl rounded-2xl bg-white/50 shadow-2xl backdrop-blur-md dark:bg-gray-900/50"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button (top right only) */}
                        <button
                            onClick={() => setModalOpen(false)}
                            className="absolute top-6 right-6 rounded-full p-2 transition hover:bg-slate-100 dark:hover:bg-gray-800"
                        >
                            <X className="h-5 w-5 text-slate-700 dark:text-slate-200" />
                        </button>

                        {/* Main Body */}
                        <div className="grid max-h-[80vh] gap-10 overflow-y-auto p-8 md:grid-cols-2">
                            {/* LEFT SIDE — PRODUCT IMAGE */}
                            <div className="flex items-center justify-center">
                                {selectedProduct.image && (
                                    <img
                                        src={getImageUrl(selectedProduct.image)}
                                        alt={selectedProduct.name}
                                        className="max-h-105 object-contain drop-shadow-[0_40px_30px_rgba(0,0,0,0.35)]"
                                    />
                                )}
                            </div>

                            {/* RIGHT SIDE — PRODUCT DETAILS */}
                            <div className="flex flex-col">
                                {/* PRODUCT NAME */}
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {selectedProduct.name}
                                </h2>

                                {/* DESCRIPTION */}
                                <p className="mt-3 text-slate-800 dark:text-slate-300">
                                    {selectedProduct.description ||
                                        'No description available.'}
                                </p>

                                {/* TABS */}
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

                                {/* TAB CONTENT */}
                                <div className="mt-4 flex-1">
                                    {activeTab === 'specs' ? (
                                        selectedProduct.specifications &&
                                        selectedProduct.specifications
                                            .length ? (
                                            selectedProduct.specifications.map(
                                                (spec: any) => (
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
                                                ),
                                            )
                                        ) : (
                                            <p className="text-sm text-slate-700 dark:text-slate-400">
                                                No specifications available.
                                            </p>
                                        )
                                    ) : selectedProduct.features &&
                                      selectedProduct.features.length ? (
                                        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-800 dark:text-slate-400">
                                            {selectedProduct.features.map(
                                                (f: any, i: number) => (
                                                    <li key={i}>
                                                        {typeof f === 'object'
                                                            ? f.feature
                                                            : String(f)}
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    ) : (
                                        <p className="text-sm text-slate-700 dark:text-slate-400">
                                            No features available.
                                        </p>
                                    )}
                                </div>

                                {/* ADD TO CART */}
                                <button
                                   onClick={() => handleAddToCart(selectedProduct)}
                                    className="mt-8 w-full rounded-xl border border-white/30 bg-white/20 px-6 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-white/30 hover:shadow-xl dark:border-gray-700/30 dark:bg-gray-800/30 dark:hover:bg-gray-800/50"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* FEEDBACK */}
            {feedback && (
                <div
                    className={`fixed top-4 right-4 z-50 flex items-center gap-2 rounded-2xl px-4 py-3 text-white shadow-lg ${
                        feedback.type === 'success'
                            ? 'bg-emerald-600'
                            : 'bg-red-600'
                    }`}
                >
                    {feedback.type === 'success' ? (
                        <CheckCircle size={18} />
                    ) : (
                        <AlertCircle size={18} />
                    )}
                    <span>{feedback.message}</span>
                </div>
            )}
        </Publiclayout>
    );
}
