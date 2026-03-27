/* eslint-disable @typescript-eslint/consistent-type-imports */
import { useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEvent } from 'react';

interface CategoryFormValues {
    name: string;
    slug: string;
    description: string;
}

interface CategoryFormProps {
    mode: 'create' | 'edit';
    initialValues?: Partial<CategoryFormValues>;
    submitUrl: string;
    submitLabel: string;
}

export default function CategoryForm({
    mode,
    initialValues,
    submitUrl,
    submitLabel,
}: CategoryFormProps) {
    const form = useForm<{
        name: string;
        slug: string;
        description: string;
        _method?: 'put';
    }>({
        name: initialValues?.name || '',
        slug: initialValues?.slug || '',
        description: initialValues?.description || '',
        _method: mode === 'edit' ? 'put' : undefined,
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        form.post(submitUrl);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                            Category Details
                        </h2>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Enter the category information.
                        </p>

                        <div className="mt-6 grid gap-5">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    value={form.data.name}
                                    onChange={(e) =>
                                        form.setData('name', e.target.value)
                                    }
                                    placeholder="Enter category name"
                                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                />
                                {form.errors.name && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {form.errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                    Slug
                                </label>
                                <input
                                    type="text"
                                    value={form.data.slug}
                                    onChange={(e) =>
                                        form.setData('slug', e.target.value)
                                    }
                                    placeholder="Leave blank to auto-generate"
                                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                />
                                {form.errors.slug && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {form.errors.slug}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                    Description
                                </label>
                                <textarea
                                    rows={6}
                                    value={form.data.description}
                                    onChange={(e) =>
                                        form.setData(
                                            'description',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Write a short category description"
                                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                />
                                {form.errors.description && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {form.errors.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <div className="flex flex-col gap-3">
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                {form.processing && (
                                    <LoaderCircle className="h-4 w-4 animate-spin" />
                                )}
                                {submitLabel}
                            </button>
                        </div>

                        {mode === 'edit' && (
                            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                                Update the category details and save changes.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </form>
    );
}