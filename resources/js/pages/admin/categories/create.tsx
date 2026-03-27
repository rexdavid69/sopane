import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import CategoryForm from '@/components/admin/categoryform';
import AdminLayout from '@/layouts/admin/adminlayout';

export default function CreateCategory() {
    return (
        <AdminLayout title="Create Category">
            <Head title="Create Category" />

            <div className="space-y-6">
                <div>
                    <Link
                        href="/admin/categories"
                        className="inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Categories
                    </Link>

                    <h1 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                        Create Category
                    </h1>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Add a new category to your catalog.
                    </p>
                </div>

                <CategoryForm
                    mode="create"
                    submitUrl="/admin/categories"
                    submitLabel="Create Category"
                />
            </div>
        </AdminLayout>
    );
}