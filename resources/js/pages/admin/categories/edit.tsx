import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import CategoryForm from '@/components/admin/categoryform';
import AdminLayout from '@/layouts/admin/adminlayout';

interface Category {
    id: number;
    name: string;
    slug?: string | null;
    description?: string | null;
}

interface Props {
    category: Category;
}

export default function EditCategory({ category }: Props) {
    return (
        <AdminLayout title="Edit Category">
            <Head title={`Edit ${category.name}`} />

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
                        Edit Category
                    </h1>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Update category details.
                    </p>
                </div>

                <CategoryForm
                    mode="edit"
                    initialValues={{
                        name: category.name,
                        slug: category.slug || '',
                        description: category.description || '',
                    }}
                    submitUrl={`/admin/categories/${category.id}`}
                    submitLabel="Update Category"
                />
            </div>
        </AdminLayout>
    );
}