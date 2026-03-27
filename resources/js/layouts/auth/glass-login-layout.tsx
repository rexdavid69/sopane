import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function GlassLoginLayout({
    children,
    title,
}: AuthLayoutProps) {
    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">

            {/* Background Image */}
            <img
                src="/images/login-bg.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Subtle Grid Pattern */}
            <div className="pointer-events-none absolute inset-0 opacity-20">
                <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:60px_60px]" />
            </div>
            

            {/* Login Card */}
            <div className="relative z-10 w-[420px] rounded-2xl border border-white/20 bg-white/10 p-10 shadow-2xl backdrop-blur-xl">

                {/* Logo */}
                <div className="mb-6 flex justify-center">
                    <Link href={home()}>
                        <AppLogoIcon className="size-12 fill-current text-white" />
                    </Link>
                </div>

                {/* Title */}
                <h2 className="mb-8 text-center text-3xl font-semibold text-white">
                    {title}
                </h2>

                {/* Form */}
                {children}

            </div>

        </section>
    );
}