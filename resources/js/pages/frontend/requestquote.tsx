import { Head, Link, useForm } from '@inertiajs/react';
import PublicLayout from '@/layouts/frontend/publiclayout';

interface CartItem {
    product_id: number;
    name: string;
    sku?: string | null;
    image?: string | null;
    quantity: number;
    price: number | null;
}

interface FormDefaults {
    full_name: string;
    email: string;
    phone?: string | null;
    address?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
    notes?: string | null;
}

interface Props {
    cartItems: CartItem[];
    formDefaults: FormDefaults;
}

function formatCurrency(value: number | null) {
    if (value === null) return 'Quote required';

    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 2,
    }).format(value);
}

export default function RequestQuotePage({
    cartItems,
    formDefaults,
}: Props) {
    const form = useForm({
        full_name: formDefaults.full_name ?? '',
        email: formDefaults.email ?? '',
        phone: formDefaults.phone ?? '',
        address: formDefaults.address ?? '',
        city: formDefaults.city ?? '',
        state: formDefaults.state ?? '',
        country: formDefaults.country ?? '',
        notes: formDefaults.notes ?? '',
    });

    const hasPricedItems = cartItems.some(item => item.price !== null);


    const pricedSubtotal = cartItems.reduce((sum, item) => {
        if (item.price === null) return sum;
        return sum + item.price * item.quantity;
    }, 0);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        form.post('/request-quote', {
            preserveScroll: true,
        });
    };

    return (
        <PublicLayout>
            <Head title="Request Quote" />

            <section className="bg-slate-50 py-12 dark:bg-slate-950">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <p className="text-sm font-medium uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">
                            Request for Quote
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Submit your request
                        </h1>
                        <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                            Review the items in your cart, provide your contact
                            details, and send your request to our team for
                            pricing and confirmation.
                        </p>
                    </div>

                    {cartItems.length === 0 ? (
                        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                                Your cart is empty
                            </h2>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                                Add some products first, then return here to
                                submit a quote request.
                            </p>
                            <div className="mt-6">
                                <Link
                                    href="/products"
                                    className="inline-flex items-center rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500"
                                >
                                    Browse Products
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                            <form
                                onSubmit={submit}
                                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
                            >
                                <div className="mb-6">
                                    <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                                        Contact details
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                        These details will be attached to your
                                        quote request for admin review.
                                    </p>
                                </div>

                                <div className="grid gap-5 md:grid-cols-2">
                                    <div className="md:col-span-2">
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Full name
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.full_name}
                                            onChange={(e) =>
                                                form.setData(
                                                    'full_name',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                        />
                                        {form.errors.full_name ? (
                                            <p className="mt-2 text-sm text-rose-600">
                                                {form.errors.full_name}
                                            </p>
                                        ) : null}
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            value={form.data.email}
                                            onChange={(e) =>
                                                form.setData(
                                                    'email',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                        />
                                        {form.errors.email ? (
                                            <p className="mt-2 text-sm text-rose-600">
                                                {form.errors.email}
                                            </p>
                                        ) : null}
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Phone
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.phone}
                                            onChange={(e) =>
                                                form.setData(
                                                    'phone',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                        />
                                        {form.errors.phone ? (
                                            <p className="mt-2 text-sm text-rose-600">
                                                {form.errors.phone}
                                            </p>
                                        ) : null}
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Address
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.address}
                                            onChange={(e) =>
                                                form.setData(
                                                    'address',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                        />
                                        {form.errors.address ? (
                                            <p className="mt-2 text-sm text-rose-600">
                                                {form.errors.address}
                                            </p>
                                        ) : null}
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            City
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.city}
                                            onChange={(e) =>
                                                form.setData(
                                                    'city',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                        />
                                        {form.errors.city ? (
                                            <p className="mt-2 text-sm text-rose-600">
                                                {form.errors.city}
                                            </p>
                                        ) : null}
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            State
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.state}
                                            onChange={(e) =>
                                                form.setData(
                                                    'state',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                        />
                                        {form.errors.state ? (
                                            <p className="mt-2 text-sm text-rose-600">
                                                {form.errors.state}
                                            </p>
                                        ) : null}
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Country
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.country}
                                            onChange={(e) =>
                                                form.setData(
                                                    'country',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                        />
                                        {form.errors.country ? (
                                            <p className="mt-2 text-sm text-rose-600">
                                                {form.errors.country}
                                            </p>
                                        ) : null}
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Notes
                                        </label>
                                        <textarea
                                            rows={5}
                                            value={form.data.notes}
                                            onChange={(e) =>
                                                form.setData(
                                                    'notes',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Add any special instructions or request details here..."
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                        />
                                        {form.errors.notes ? (
                                            <p className="mt-2 text-sm text-rose-600">
                                                {form.errors.notes}
                                            </p>
                                        ) : null}
                                    </div>
                                </div>

                                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                    <button
                                        type="submit"
                                        disabled={form.processing}
                                        className="inline-flex items-center justify-center rounded-xl bg-cyan-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {form.processing
                                            ? 'Submitting...'
                                            : 'Submit Quote Request'}
                                    </button>

                                    <Link
                                        href="/cart"
                                        className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                                    >
                                        Back to Cart
                                    </Link>
                                </div>
                            </form>

                            <aside className="space-y-6">
                                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                        Selected Items
                                    </h2>

                                    <div className="mt-5 space-y-4">
                                        {cartItems.map((item) => (
                                            <div
                                                key={`${item.product_id}-${item.quantity}`}
                                                className="flex items-start gap-4 rounded-2xl border border-slate-100 p-4 dark:border-slate-800"
                                            >
                                                <div className="h-16 w-16 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                                                    {item.image ? (
                                                        <img
                                                            src={`/storage/${item.image}`}
                                                            alt={item.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                                                            No image
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <h3 className="truncate font-medium text-slate-900 dark:text-white">
                                                        {item.name}
                                                    </h3>

                                                    <div className="mt-1 space-y-1 text-sm text-slate-500 dark:text-slate-400">
                                                        <p>
                                                            SKU:{' '}
                                                            {item.sku || '—'}
                                                        </p>
                                                        <p>
                                                            Quantity:{' '}
                                                            {item.quantity}
                                                        </p>
                                                        <p>
                                                            Price:{' '}
                                                            {formatCurrency(
                                                                item.price,
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                                        Summary
                                    </h2>

                                    <div className="mt-4 space-y-3 text-sm">
                                        <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                                            <span>Items</span>
                                            <span className="font-medium text-slate-900 dark:text-white">
                                                {cartItems.length}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                                            <span>Priced subtotal</span>
                                            <span className="font-medium text-slate-900 dark:text-white">
                                                {formatCurrency(
                                                    pricedSubtotal,
                                                )}
                                            </span>
                                        </div>

                                        <div className="border-t border-slate-200 pt-3 dark:border-slate-800" />

                                        <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                                            Final pricing will be reviewed and
                                            confirmed by the admin team before
                                            the request is turned into a formal
                                            quote.
                                        </p>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}