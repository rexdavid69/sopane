import { Head, router, usePage, Link } from '@inertiajs/react';
import { 
    ArrowLeft, 
    CreditCard, 
    Package, 
    Banknote
} from 'lucide-react';
import { useState } from 'react';
import UserLayout from '@/layouts/frontend/userlayout';

export default function QuoteCheckout() {
    const { quote, auth } = usePage<any>().props;
    const [processing, setProcessing] = useState(false);

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(value);
    };

    const payWithPaystack = () => {
        setProcessing(true);
        const handler = (window as any).PaystackPop.setup({
            key: 'YOUR_PAYSTACK_PUBLIC_KEY', 
            email: auth.user.email,
            amount: quote.total * 100, 
            currency: 'NGN',
            callback: (response: any) => {
                router.post(`/dashboard/quotes/${quote.id}/checkout`, {
                    payment_method: 'paystack',
                    payment_reference: response.reference
                });
            },
            onClose: () => setProcessing(false)
        });
        handler.openIframe();
    };

    const confirmManualOrder = () => {
        router.post(`/dashboard/quotes/${quote.id}/checkout`, { payment_method: 'manual' });
    };

    return (
        <UserLayout title="Complete Your Order">
            <Head title={`Checkout - ${quote.reference}`}>
                <script src="https://js.paystack.co/v1/inline.js"></script>
            </Head>

            <div className="space-y-6">
                <section className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8 dark:border-white/10">
                    <Link href={`/dashboard/requests/${quote.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white">
                        <ArrowLeft className="h-4 w-4" /> Back to Quote
                    </Link>
                    <h1 className="mt-4 text-3xl font-bold tracking-tight">Checkout Quote #{quote.reference}</h1>
                </section>

                <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                    <div className="space-y-6">
                        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2"><Package className="h-5 w-5 text-cyan-500"/> Order Items</h2>
                            <div className="divide-y divide-slate-100 dark:divide-white/5">
                                {quote.items.map((item: any) => (
                                    <div key={item.id} className="py-4 flex justify-between">
                                        <span>{item.product_name_snapshot} x {item.quantity}</span>
                                        <span className="font-bold">{formatCurrency(item.admin_line_total)}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <div className="space-y-6">
                        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 md:p-6">
                            <h2 className="text-lg font-semibold mb-6">Payment Options</h2>
                            
                            <div className="space-y-4">
                                <div className="flex justify-between font-bold text-xl mb-6">
                                    <span>Total Amount</span>
                                    <span className="text-cyan-600">{formatCurrency(quote.total)}</span>
                                </div>

                                <button onClick={payWithPaystack} disabled={processing} className="w-full flex items-center justify-center gap-2 rounded-2xl bg-cyan-500 py-4 font-bold text-white transition-all hover:bg-cyan-400">
                                    <CreditCard className="h-5 w-5" /> {processing ? 'Processing...' : 'Pay with Card Now'}
                                </button>

                                <button onClick={confirmManualOrder} className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 py-4 font-bold text-slate-600 hover:bg-slate-50">
                                    <Banknote className="h-5 w-5" /> Request Bank Transfer Invoice
                                </button>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </UserLayout>
    );
}