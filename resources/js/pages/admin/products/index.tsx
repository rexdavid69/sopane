/* eslint-disable react-hooks/set-state-in-effect */
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Eye, Pencil, Search, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import PageHeader from '@/components/admin/pageheader';
import AdminLayout from '@/layouts/admin/adminlayout';

interface ProductRow {
    id: number;
    name: string;
    description?: string | null;
    image?: string | null;
    category: string | null;
    manufacturer: string | null;
    manufacturer_category?: string | null;
    price: string | number | null;
    stock: number;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface ProductsPageProps {
    filters: {
        search: string;
    };
    flash?: {
        success?: string | null;
        error?: string | null;
    };
    products: {
        data: ProductRow[];
        links: PaginationLink[];
        from: number | null;
        to: number | null;
        total: number;
    };
}

export default function ProductsIndex() {
    const { products, filters, flash } = usePage<ProductsPageProps>().props;

    const [search, setSearch] = useState(filters.search ?? '');
    const [selectedProduct, setSelectedProduct] = useState<ProductRow | null>(
        null,
    );
    const [deletingId, setDeletingId] = useState<number | null>(null);

    useEffect(() => {
        setSearch(filters.search ?? '');
    }, [filters.search]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                '/admin/products',
                { search },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                    only: ['products', 'filters', 'flash'],
                },
            );
        }, 350);

        return () => clearTimeout(timeout);
    }, [search]);

    const showingText = useMemo(() => {
        if (!products.total) return 'No products found';
        return `Showing ${products.from ?? 0} to ${products.to ?? 0} of ${products.total}`;
    }, [products.from, products.to, products.total]);

    const handleDelete = (product: ProductRow) => {
        const confirmed = window.confirm(
            `Delete "${product.name}"? This action cannot be undone.`,
        );

        if (!confirmed) return;

        setDeletingId(product.id);

        router.delete(`/admin/products/${product.id}`, {
            preserveScroll: true,
            onFinish: () => setDeletingId(null),
        });
    };

    return (
        <AdminLayout title="Products">
            <Head title="Products" />

            <div className="space-y-6">
                {(flash?.success || flash?.error) && (
                    <div
                        className={`rounded-2xl border px-4 py-3 text-sm ${
                            flash?.success
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300'
                                : 'border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300'
                        }`}
                    >
                        {flash?.success || flash?.error}
                    </div>
                )}

                <PageHeader
                    eyebrow="Catalog"
                    title="Products"
                    description="Manage product records, pricing, stock, images, and visibility."
                    actions={
                        <Link
                            href="/admin/products/create"
                            className="inline-flex rounded-2xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-700"
                        >
                            Add Product
                        </Link>
                    }
                />

                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex flex-col gap-3 border-b border-slate-200 p-4 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
                        <div className="relative w-full md:max-w-sm">
                            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products..."
                                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2 pr-4 pl-10 text-sm outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                            />
                        </div>

                        <div className="text-sm text-slate-500 dark:text-slate-400">
                            {products.total} product
                            {products.total === 1 ? '' : 's'}
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full text-left text-sm">
                            <thead className="bg-slate-50 dark:bg-slate-800/60">
                                <tr>
                                    <th className="px-4 py-3 font-semibold">
                                        Image
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Name
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Category
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Manufacturer
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Price
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Stock
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.data.length > 0 ? (
                                    products.data.map((product) => (
                                        <tr
                                            key={product.id}
                                            className="border-t border-slate-200 dark:border-slate-800"
                                        >
                                            <td className="px-4 py-4">
                                                {product.image ? (
                                                    <img
                                                        src={`/storage/${product.image}`}
                                                        alt={product.name}
                                                        className="h-14 w-14 rounded-xl object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-xs text-slate-400 dark:bg-slate-800">
                                                        No image
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-4 py-4">
                                                <div className="font-semibold text-slate-900 dark:text-white">
                                                    {product.name}
                                                </div>
                                                <div className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                                                    {product.description ||
                                                        'No description'}
                                                </div>
                                            </td>

                                            <td className="px-4 py-4">
                                                {product.category ?? '-'}
                                            </td>

                                            <td className="px-4 py-4">
                                                {product.manufacturer ?? '-'}
                                            </td>

                                            <td className="px-4 py-4">
                                                {product.price ?? '-'}
                                            </td>

                                            <td className="px-4 py-4">
                                                {product.stock}
                                            </td>

                                            <td className="px-4 py-4">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setSelectedProduct(
                                                                product,
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                        View
                                                    </button>

                                                    <Link
                                                        href={`/admin/products/${product.id}/edit`}
                                                        className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-3 py-2 text-sm font-medium text-white hover:bg-cyan-700"
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                        Edit
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(
                                                                product,
                                                            )
                                                        }
                                                        disabled={
                                                            deletingId ===
                                                            product.id
                                                        }
                                                        className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900/40 dark:text-red-400 dark:hover:bg-red-950/30"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                        {deletingId ===
                                                        product.id
                                                            ? 'Deleting...'
                                                            : 'Delete'}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr className="border-t border-slate-200 dark:border-slate-800">
                                        <td
                                            colSpan={7}
                                            className="px-4 py-10 text-center text-slate-500 dark:text-slate-400"
                                        >
                                            No products found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {products.links.length > 3 && (
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-4 dark:border-slate-800">
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {showingText}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {products.links.map((link, index) => (
                                    <button
                                        key={`${link.label}-${index}`}
                                        type="button"
                                        disabled={!link.url}
                                        onClick={() => {
                                            if (link.url) {
                                                router.visit(link.url, {
                                                    preserveState: true,
                                                    preserveScroll: true,
                                                    only: [
                                                        'products',
                                                        'filters',
                                                        'flash',
                                                    ],
                                                });
                                            }
                                        }}
                                        className={`rounded-xl px-3 py-2 text-sm ${
                                            link.active
                                                ? 'bg-cyan-600 text-white'
                                                : 'border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                                        }`}
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {selectedProduct && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
                        <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                        {selectedProduct.name}
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                        {selectedProduct.manufacturer ??
                                            'No manufacturer'}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedProduct(null)}
                                    className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>

                            <div className="mt-6 grid gap-6 md:grid-cols-[220px_1fr]">
                                <div>
                                    {selectedProduct.image ? (
                                        <img
                                            src={`/storage/${selectedProduct.image}`}
                                            alt={selectedProduct.name}
                                            className="h-56 w-full rounded-2xl object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-56 w-full items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                                            No image
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                                            <p className="text-xs uppercase tracking-wide text-slate-400">
                                                Category
                                            </p>
                                            <p className="mt-1 font-medium">
                                                {selectedProduct.category ?? '-'}
                                            </p>
                                        </div>

                                        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                                            <p className="text-xs uppercase tracking-wide text-slate-400">
                                                Price
                                            </p>
                                            <p className="mt-1 font-medium">
                                                {selectedProduct.price ?? '-'}
                                            </p>
                                        </div>

                                        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                                            <p className="text-xs uppercase tracking-wide text-slate-400">
                                                Stock
                                            </p>
                                            <p className="mt-1 font-medium">
                                                {selectedProduct.stock}
                                            </p>
                                        </div>

                                        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                                            <p className="text-xs uppercase tracking-wide text-slate-400">
                                                Product ID
                                            </p>
                                            <p className="mt-1 font-medium">
                                                #{selectedProduct.id}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                                        <p className="text-xs uppercase tracking-wide text-slate-400">
                                            Description
                                        </p>
                                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                            {selectedProduct.description ||
                                                'No description'}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-3">
                                        <Link
                                            href={`/admin/products/${selectedProduct.id}/edit`}
                                            className="inline-flex items-center gap-2 rounded-2xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-700"
                                        >
                                            <Pencil className="h-4 w-4" />
                                            Edit Product
                                        </Link>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSelectedProduct(null)
                                            }
                                            className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold dark:border-slate-700"
                                        >
                                            Close
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}