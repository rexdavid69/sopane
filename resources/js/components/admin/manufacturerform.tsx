/* eslint-disable @typescript-eslint/consistent-type-imports */
import { useForm } from '@inertiajs/react';
import { Image as ImageIcon, LoaderCircle, Upload } from 'lucide-react';
import { ChangeEvent, FormEvent, useMemo, useState } from 'react';

interface ManufacturerFormValues {
    name: string;
    description: string;
    logo?: string | null;
}

interface ManufacturerFormProps {
    mode: 'create' | 'edit';
    initialValues?: Partial<ManufacturerFormValues>;
    submitUrl: string;
    submitLabel: string;
}

export default function ManufacturerForm({
    mode,
    initialValues,
    submitUrl,
    submitLabel,
}: ManufacturerFormProps) {
    const [preview, setPreview] = useState<string | null>(() => {
        if (!initialValues?.logo) return null;

        if (/^https?:\/\//i.test(initialValues.logo)) return initialValues.logo;

        const appUrl =
            (import.meta.env.VITE_APP_URL as string) || window.location.origin;
        const clean = initialValues.logo
            .replace(/^\/+/, '')
            .replace(/^storage\//, '');

        return `${appUrl}/storage/${clean}`;
    });

    const form = useForm<{
        name: string;
        description: string;
        logo: File | null;
        _method?: 'put';
    }>({
        name: initialValues?.name || '',
        description: initialValues?.description || '',
        logo: null,
        _method: mode === 'edit' ? 'put' : undefined,
    });

    const hasExistingLogo = useMemo(() => !!preview, [preview]);

    const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        form.setData('logo', file);

        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        form.post(submitUrl, {
            forceFormData: true,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                            Manufacturer Details
                        </h2>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Enter the main manufacturer information.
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
                                    placeholder="Enter manufacturer name"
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
                                    placeholder="Write a short manufacturer description"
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
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                            Logo
                        </h2>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Upload a manufacturer logo image.
                        </p>

                        <div className="mt-6">
                            <label className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center transition hover:border-cyan-400 hover:bg-cyan-50/40 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-cyan-700 dark:hover:bg-cyan-950/20">
                                {hasExistingLogo ? (
                                    <div className="space-y-4">
                                        <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
                                            <img
                                                src={preview!}
                                                alt="Manufacturer logo preview"
                                                className="h-full w-full object-contain"
                                            />
                                        </div>
                                        <div className="flex items-center justify-center gap-2 text-sm font-medium text-cyan-600 dark:text-cyan-400">
                                            <Upload className="h-4 w-4" />
                                            Change logo
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                                            <ImageIcon className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                                Click to upload logo
                                            </p>
                                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                                JPG, PNG, WEBP or SVG up to 2MB
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleLogoChange}
                                    className="hidden"
                                />
                            </label>

                            {form.errors.logo && (
                                <p className="mt-2 text-sm text-red-500">
                                    {form.errors.logo}
                                </p>
                            )}
                        </div>
                    </div>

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
                                Updating this manufacturer will keep the current
                                logo unless you upload a new one.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </form>
    );
}
