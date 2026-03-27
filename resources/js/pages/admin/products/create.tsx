import { Head, useForm } from '@inertiajs/react';
import PageHeader from '@/components/admin/pageheader';
import AdminLayout from '@/layouts/admin/adminlayout';

interface OptionItem {
    id: number;
    name: string;
    manufacturer_id?: number | null;
    category_id?: number | null;
}

interface CreateProductPageProps {
    manufacturers: OptionItem[];
    categories: OptionItem[];
    manufacturerCategories: OptionItem[];
}

type ProductFormData = {
    name: string;
    description: string;
    price: string;
    stock: string;
    image: File | null;
    manufacturer_id: string;
    category_id: string;
    manufacturer_category_id: string;
    features: { feature: string }[];
    specifications: { key: string; value: string }[];
};

export default function CreateProduct({
    manufacturers,
    categories,
    manufacturerCategories,
}: CreateProductPageProps) {
    const { data, setData, post, processing, errors } = useForm<ProductFormData>(
        {
            name: '',
            description: '',
            price: '',
            stock: '0',
            image: null,
            manufacturer_id: '',
            category_id: '',
            manufacturer_category_id: '',
            features: [{ feature: '' }],
            specifications: [{ key: '', value: '' }],
        },
    );

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/products');
    };

    const addFeature = () => {
        setData('features', [...data.features, { feature: '' }]);
    };

    const removeFeature = (index: number) => {
        setData(
            'features',
            data.features.filter((_, i) => i !== index),
        );
    };

    const updateFeature = (index: number, value: string) => {
        const updated = [...data.features];
        updated[index].feature = value;
        setData('features', updated);
    };

    const addSpecification = () => {
        setData('specifications', [...data.specifications, { key: '', value: '' }]);
    };

    const removeSpecification = (index: number) => {
        setData(
            'specifications',
            data.specifications.filter((_, i) => i !== index),
        );
    };

    const updateSpecification = (
        index: number,
        field: 'key' | 'value',
        value: string,
    ) => {
        const updated = [...data.specifications];
        updated[index][field] = value;
        setData('specifications', updated);
    };

    return (
        <AdminLayout title="Add Product">
            <Head title="Add Product" />

            <form onSubmit={submit} className="space-y-6">
                <PageHeader
                    eyebrow="Catalog"
                    title="Add Product"
                    description="Create a new product with features and specifications."
                    actions={
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-2xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-700 disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Save Product'}
                        </button>
                    }
                />

                <div className="grid gap-6 xl:grid-cols-3">
                    <div className="xl:col-span-2 space-y-6">
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <h3 className="text-lg font-semibold">Basic Information</h3>

                            <div className="mt-6 grid gap-4 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <label className="mb-2 block text-sm font-medium">
                                        Product Name
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                                    />
                                    {errors.name && (
                                        <p className="mt-2 text-sm text-red-500">{errors.name}</p>
                                    )}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="mb-2 block text-sm font-medium">
                                        Description
                                    </label>
                                    <textarea
                                        value={data.description}
                                        onChange={(e) =>
                                            setData('description', e.target.value)
                                        }
                                        rows={5}
                                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                                    />
                                    {errors.description && (
                                        <p className="mt-2 text-sm text-red-500">
                                            {errors.description}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Price
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                                    />
                                    {errors.price && (
                                        <p className="mt-2 text-sm text-red-500">{errors.price}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Stock
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={data.stock}
                                        onChange={(e) => setData('stock', e.target.value)}
                                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                                    />
                                    {errors.stock && (
                                        <p className="mt-2 text-sm text-red-500">{errors.stock}</p>
                                    )}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="mb-2 block text-sm font-medium">
                                        Product Image
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) =>
                                            setData('image', e.target.files?.[0] ?? null)
                                        }
                                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none file:mr-4 file:rounded-xl file:border-0 file:bg-cyan-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white dark:border-slate-700 dark:bg-slate-950"
                                    />
                                    {errors.image && (
                                        <p className="mt-2 text-sm text-red-500">{errors.image}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="flex items-center justify-between gap-4">
                                <h3 className="text-lg font-semibold">Features</h3>
                                <button
                                    type="button"
                                    onClick={addFeature}
                                    className="rounded-2xl border border-slate-200 px-4 py-2 text-sm dark:border-slate-700"
                                >
                                    Add Feature
                                </button>
                            </div>

                            <div className="mt-6 space-y-3">
                                {data.features.map((feature, index) => (
                                    <div key={index} className="flex gap-3">
                                        <input
                                            type="text"
                                            value={feature.feature}
                                            onChange={(e) =>
                                                updateFeature(index, e.target.value)
                                            }
                                            placeholder="Enter product feature"
                                            className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeFeature(index)}
                                            className="rounded-2xl border border-red-200 px-4 py-3 text-sm text-red-600"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="flex items-center justify-between gap-4">
                                <h3 className="text-lg font-semibold">Specifications</h3>
                                <button
                                    type="button"
                                    onClick={addSpecification}
                                    className="rounded-2xl border border-slate-200 px-4 py-2 text-sm dark:border-slate-700"
                                >
                                    Add Specification
                                </button>
                            </div>

                            <div className="mt-6 space-y-3">
                                {data.specifications.map((specification, index) => (
                                    <div
                                        key={index}
                                        className="grid gap-3 md:grid-cols-[1fr_1fr_auto]"
                                    >
                                        <input
                                            type="text"
                                            value={specification.key}
                                            onChange={(e) =>
                                                updateSpecification(
                                                    index,
                                                    'key',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Key"
                                            className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                                        />
                                        <input
                                            type="text"
                                            value={specification.value}
                                            onChange={(e) =>
                                                updateSpecification(
                                                    index,
                                                    'value',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Value"
                                            className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeSpecification(index)}
                                            className="rounded-2xl border border-red-200 px-4 py-3 text-sm text-red-600"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <h3 className="text-lg font-semibold">Relationships</h3>

                            <div className="mt-6 space-y-4">
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Manufacturer
                                    </label>
                                    <select
                                        value={data.manufacturer_id}
                                        onChange={(e) =>
                                            setData('manufacturer_id', e.target.value)
                                        }
                                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                                    >
                                        <option value="">Select manufacturer</option>
                                        {manufacturers.map((manufacturer) => (
                                            <option
                                                key={manufacturer.id}
                                                value={manufacturer.id}
                                            >
                                                {manufacturer.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.manufacturer_id && (
                                        <p className="mt-2 text-sm text-red-500">
                                            {errors.manufacturer_id}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Category
                                    </label>
                                    <select
                                        value={data.category_id}
                                        onChange={(e) =>
                                            setData('category_id', e.target.value)
                                        }
                                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                                    >
                                        <option value="">Select category</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.category_id && (
                                        <p className="mt-2 text-sm text-red-500">
                                            {errors.category_id}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Manufacturer Category
                                    </label>
                                    <select
                                        value={data.manufacturer_category_id}
                                        onChange={(e) =>
                                            setData(
                                                'manufacturer_category_id',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
                                    >
                                        <option value="">
                                            Select manufacturer category
                                        </option>
                                        {manufacturerCategories.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.manufacturer_category_id && (
                                        <p className="mt-2 text-sm text-red-500">
                                            {errors.manufacturer_category_id}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}