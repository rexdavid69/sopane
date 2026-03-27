import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import ManufacturerForm from '@/components/admin/manufacturerform';
import AdminLayout from '@/layouts/admin/adminlayout';

export default function CreateManufacturer() {
    return (
        <AdminLayout title="Create Manufacturer">
            <Head title="Create Manufacturer" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <Link
                            href="/admin/manufacturers"
                            className="inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Manufacturers
                        </Link>

                        <h1 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                            Create Manufacturer
                        </h1>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Add a new manufacturer to your catalog.
                        </p>
                    </div>
                </div>

                <ManufacturerForm
                    mode="create"
                    submitUrl="/admin/manufacturers"
                    submitLabel="Create Manufacturer"
                />
            </div>
        </AdminLayout>
    );
}