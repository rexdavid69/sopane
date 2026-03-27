import { useCart } from '@/context/cartcontext'
import PublicLayout from '@/layouts/frontend/publiclayout'

export default function RequestQuotePage() {
    const { cart } = useCart()

    return (
        <PublicLayout>
            <section className="py-12">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                        Request for Quote
                    </h1>

                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        This page is ready for the quote form. Your selected items are shown below.
                    </p>

                    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
                            Selected Items
                        </h2>

                        {cart.length === 0 ? (
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                No items in cart.
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {cart.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between border-b border-slate-100 pb-3 text-sm dark:border-slate-800"
                                    >
                                        <span className="text-slate-800 dark:text-slate-200">
                                            {item.name}
                                        </span>
                                        <span className="text-slate-500 dark:text-slate-400">
                                            Qty: {item.quantity}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    )
}
