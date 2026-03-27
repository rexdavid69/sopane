import { Head, Link, router } from '@inertiajs/react';
import {  Image as ImageIcon, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import AdminLayout from '@/layouts/admin/adminlayout';

interface Manufacturer {
    id: number;
    name: string;
    logo?: string | null;
    created_at?: string;
}

interface Props {
    manufacturers: Manufacturer[];
}

export default function ManufacturersIndex({ manufacturers }: Props) {
    const [search, setSearch] = useState('');

    const APP_URL =
        (import.meta.env.VITE_APP_URL as string) || window.location.origin;

    const getImageUrl = (path?: string | null) => {
        if (!path) return '';
        if (/^https?:\/\//i.test(path)) return path;

        const clean = path.replace(/^\/+/, '').replace(/^storage\//, '');
        return `${APP_URL}/storage/${clean}`;
    };

    const filteredManufacturers = useMemo(() => {
        return manufacturers.filter((manufacturer) =>
            manufacturer.name.toLowerCase().includes(search.toLowerCase()),
        );
    }, [manufacturers, search]);

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this manufacturer?')) {
            router.delete(`/admin/manufacturers/${id}`);
        }
    };

    return (
        <AdminLayout title="Manufacturers">
            <Head title="Manufacturers" />

            <div className="space-y-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                            Manufacturers
                        </h1>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Manage all product manufacturers from one place.
                        </p>
                    </div>

                    <Link
                        href="/admin/manufacturers/create"
                        className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-cyan-700"
                    >
                        <Plus size={16} />
                        Add Manufacturer
                    </Link>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="relative max-w-md">
                        <Search
                            size={18}
                            className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search manufacturers..."
                            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 ring-0 outline-none placeholder:text-slate-400 focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                        />
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                            <thead className="bg-slate-50 dark:bg-slate-950">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-slate-500 uppercase">
                                        Manufacturer
                                    </th>
                                  
                                    <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-slate-500 uppercase">
                                        Created
                                    </th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold tracking-wider text-slate-500 uppercase">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                {filteredManufacturers.length > 0 ? (
                                    filteredManufacturers.map(
                                        (manufacturer) => {
                                            const logo = getImageUrl(
                                                manufacturer.logo,
                                            );

                                            return (
                                                <tr
                                                    key={manufacturer.id}
                                                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                                >
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            {logo ? (
                                                                <div className="flex h-22 w-22 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950">
                                                                    <img
                                                                        src={
                                                                            logo
                                                                        }
                                                                        alt={
                                                                            manufacturer.name
                                                                        }
                                                                        className="h-full w-full object-contain"
                                                                    />
                                                                </div>
                                                            ) : (
                                                                <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-500">
                                                                    <ImageIcon
                                                                        size={
                                                                            24
                                                                        }
                                                                    />
                                                                </div>
                                                            )}

                                                            <div className="min-w-0">
                                                                <p className="truncate font-semibold text-slate-900 dark:text-white">
                                                                    {
                                                                        manufacturer.name
                                                                    }
                                                                </p>
                                                                
                                                            </div>
                                                        </div>
                                                    </td>

                                                  

                                                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                                                        {manufacturer.created_at
                                                            ? new Date(
                                                                  manufacturer.created_at,
                                                              ).toLocaleDateString()
                                                            : '—'}
                                                    </td>

                                                    <td className="px-6 py-4 text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <Link
                                                                href={`/admin/manufacturers/${manufacturer.id}/edit`}
                                                                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                                                            >
                                                                Edit
                                                            </Link>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        manufacturer.id,
                                                                    )
                                                                }
                                                                className="rounded-lg border border-red-300 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        },
                                    )
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-6 py-12 text-center text-sm text-slate-500 dark:text-slate-400"
                                        >
                                            No manufacturers found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
