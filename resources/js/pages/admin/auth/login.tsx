import { Head, useForm } from '@inertiajs/react';
import { LockKeyhole, Mail, ShieldCheck } from 'lucide-react';

export default function AdminLogin() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <>
            <Head title="Admin Login" />

            <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
                <div className="hidden w-1/2 items-center justify-center bg-linear-to-br from-slate-950 via-cyan-950 to-slate-900 p-10 lg:flex">
                    <div className="max-w-lg text-white">
                        <div className="mb-6 inline-flex rounded-2xl bg-white/10 p-4 backdrop-blur">
                            <ShieldCheck className="h-8 w-8" />
                        </div>

                        <h1 className="text-4xl font-bold leading-tight">
                            Sopane Admin Control Center
                        </h1>

                        <p className="mt-4 text-slate-300">
                            Securely manage products, manufacturers, categories,
                            users, orders, requests, and notifications.
                        </p>
                    </div>
                </div>

                <div className="flex w-full items-center justify-center px-4 py-10 lg:w-1/2">
                    <form
                        onSubmit={submit}
                        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900"
                    >
                        <h2 className="text-3xl font-bold">Admin Login</h2>
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                            Sign in to access the Sopane admin panel.
                        </p>

                        <div className="mt-8 space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Email
                                </label>

                                <div className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-700">
                                    <Mail className="h-4 w-4 text-slate-400" />
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        className="w-full bg-transparent outline-none"
                                        placeholder="admin@example.com"
                                    />
                                </div>

                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Password
                                </label>

                                <div className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-700">
                                    <LockKeyhole className="h-4 w-4 text-slate-400" />
                                    <input
                                        type="password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        className="w-full bg-transparent outline-none"
                                        placeholder="••••••••"
                                    />
                                </div>

                                {errors.password && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={(e) =>
                                        setData('remember', e.target.checked)
                                    }
                                    className="rounded border-slate-300"
                                />
                                Remember me
                            </label>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-2xl bg-cyan-600 px-4 py-3 font-semibold text-white hover:bg-cyan-700 disabled:opacity-50"
                            >
                                {processing ? 'Signing in...' : 'Sign In'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
