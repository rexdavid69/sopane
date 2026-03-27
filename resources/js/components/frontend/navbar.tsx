/* eslint-disable @typescript-eslint/no-unused-vars */
import type { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';
import {
    ChevronDown,
    LogIn,
    Menu,
    Moon,
    Sun,
    User,
    UserCircle,
    UserPlus,
    X,
    LogOut,
    ShoppingCart,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useCart } from '@/context/cartcontext';

interface AuthUser {
    id: number;
    name: string;
    email?: string;
}

interface CustomPageProps extends InertiaPageProps {
    auth?: {
        user?: AuthUser | null;
    };
    [key: string]: unknown;
}

export default function Navbar() {
    const page = usePage<CustomPageProps>();
    const user = page.props.auth?.user ?? null;
    const currentPath = useMemo(() => page.url.split('?')[0], [page.url]);
    const { cartCount, toggleCart } = useCart();

    const [darkMode, setDarkMode] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        return localStorage.getItem('theme') === 'dark';
    });

    const [productsOpen, setProductsOpen] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const productsRef = useRef<HTMLDivElement | null>(null);
    const accountRef = useRef<HTMLDivElement | null>(null);
    const productsCloseTimeout = useRef<ReturnType<typeof setTimeout> | null>(
        null,
    );

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;

            if (productsRef.current && !productsRef.current.contains(target)) {
                setProductsOpen(false);
            }

            if (accountRef.current && !accountRef.current.contains(target)) {
                setAccountOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setProductsOpen(false);
                setAccountOpen(false);
                setMobileMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        window.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('keydown', handleEscape);
        };
    }, []);

    useEffect(() => {
        return () => {
            if (productsCloseTimeout.current) {
                clearTimeout(productsCloseTimeout.current);
            }
        };
    }, []);

    const toggleTheme = () => setDarkMode((prev) => !prev);

    const navLinkClass = (href: string) =>
        `transition-colors hover:text-cyan-600 dark:hover:text-cyan-400 ${
            currentPath === href ? 'text-cyan-600 dark:text-cyan-400' : ''
        }`;

    const cartLinkClass = `relative inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition ${
        currentPath === '/cart'
            ? 'border-cyan-600 text-cyan-600 dark:border-cyan-400 dark:text-cyan-400'
            : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5'
    }`;

    return (
        <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/90">
            <div className="container-standard flex h-16 items-center justify-between">
                <Link href="/" className="font-heading text-xl tracking-tight">
                    Sopane
                </Link>

                <div className="hidden items-center gap-8 text-sm font-medium md:flex">
                    <Link href="/" className={navLinkClass('/')}>
                        Home
                    </Link>

                    <div
                        className="relative"
                        ref={productsRef}
                        onMouseEnter={() => {
                            if (productsCloseTimeout.current) {
                                clearTimeout(productsCloseTimeout.current);
                            }
                            setProductsOpen(true);
                        }}
                        onMouseLeave={() => {
                            productsCloseTimeout.current = setTimeout(() => {
                                setProductsOpen(false);
                            }, 220);
                        }}
                    >
                        <div className="flex items-center">
                            <Link
                                href="/products"
                                className={navLinkClass('/products')}
                            >
                                Products
                            </Link>

                            <button
                                type="button"
                                onClick={() => setProductsOpen((prev) => !prev)}
                                className="ml-1 rounded p-1 transition hover:bg-slate-100 dark:hover:bg-white/5"
                                aria-label="Toggle manufacturers menu"
                            >
                                <ChevronDown
                                    size={16}
                                    className={`transition-transform ${
                                        productsOpen ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                        </div>

                        {productsOpen && (
                            <div
                                className="absolute top-full left-0 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-white/10 dark:bg-slate-900"
                                onMouseEnter={() => {
                                    if (productsCloseTimeout.current) {
                                        clearTimeout(
                                            productsCloseTimeout.current,
                                        );
                                    }
                                }}
                                onMouseLeave={() => {
                                    productsCloseTimeout.current = setTimeout(
                                        () => {
                                            setProductsOpen(false);
                                        },
                                        220,
                                    );
                                }}
                            >
                                <Link
                                    href="/manufacturers"
                                    className="block px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-cyan-600 dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-cyan-400"
                                >
                                    Manufacturers
                                </Link>
                            </div>
                        )}
                    </div>

                    <Link href="/about" className={navLinkClass('/about')}>
                        About
                    </Link>

                    <Link href="/contact" className={navLinkClass('/contact')}>
                        Contact
                    </Link>
                </div>

                <div className="hidden items-center gap-3 md:flex">
                    <button
                        type="button"
                        onClick={toggleCart}
                        className="relative rounded-xl border border-slate-200 p-2 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5"
                        aria-label="Cart"
                    >
                        <ShoppingCart size={18} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 inline-flex min-h-4.5 min-w-4.5 items-center justify-center rounded-full bg-cyan-600 px-1 text-[10px] font-bold text-white">
                                {cartCount > 99 ? '99+' : cartCount}
                            </span>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="rounded-xl border border-slate-200 p-2 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5"
                        aria-label="Toggle Theme"
                    >
                        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    {user ? (
                        <div className="relative" ref={accountRef}>
                            <button
                                type="button"
                                onClick={() => setAccountOpen((prev) => !prev)}
                                className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5"
                            >
                                <UserCircle size={18} />
                                <span className="max-w-32 truncate">
                                    {user.name}
                                </span>
                                <ChevronDown
                                    size={16}
                                    className={`transition-transform ${
                                        accountOpen ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>

                            {accountOpen && (
                                <div className="absolute top-full right-0 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-white/10 dark:bg-slate-900">
                                    <Link
                                        href="/dashboard"
                                        className="block px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5"
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/dashboard/account/profile"
                                        className="flex items-center gap-2 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5"
                                    >
                                        <User size={16} />
                                        My Account
                                    </Link>
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-red-600 transition hover:bg-slate-50 dark:text-red-400 dark:hover:bg-white/5"
                                    >
                                        <LogOut size={16} />
                                        Logout
                                    </Link>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5"
                            >
                                <LogIn size={16} />
                                Login
                            </Link>

                            <Link
                                href="/register"
                                className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-cyan-700"
                            >
                                <UserPlus size={16} />
                                Register
                            </Link>
                        </>
                    )}
                </div>

                <div className="flex items-center gap-2 md:hidden">
                    <Link
                        href="/cart"
                        className="relative rounded-xl border border-slate-200 p-2 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5"
                        aria-label="Cart"
                    >
                        <ShoppingCart size={18} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 inline-flex min-h-4.5 min-w-4.5 items-center justify-center rounded-full bg-cyan-600 px-1 text-[10px] font-bold text-white">
                                {cartCount > 99 ? '99+' : cartCount}
                            </span>
                        )}
                    </Link>

                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="rounded-xl border border-slate-200 p-2 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5"
                        aria-label="Toggle Theme"
                    >
                        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        className="rounded-xl border border-slate-200 p-2 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5"
                        aria-label="Toggle Menu"
                    >
                        {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-white/10 dark:bg-slate-950">
                    <div className="flex flex-col gap-2 text-sm font-medium">
                        <Link
                            href="/"
                            className="rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-white/5"
                        >
                            Home
                        </Link>
                        <Link
                            href="/products"
                            className="rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-white/5"
                        >
                            Products
                        </Link>
                        <Link
                            href="/manufacturers"
                            className="rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-white/5"
                        >
                            Manufacturers
                        </Link>
                        <Link
                            href="/cart"
                            className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-white/5"
                        >
                            <span>Cart</span>
                            {cartCount > 0 && (
                                <span className="inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-cyan-600 px-1 text-[10px] font-bold text-white">
                                    {cartCount > 99 ? '99+' : cartCount}
                                </span>
                            )}
                        </Link>
                        <Link
                            href="/about"
                            className="rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-white/5"
                        >
                            About
                        </Link>
                        <Link
                            href="/contact"
                            className="rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-white/5"
                        >
                            Contact
                        </Link>

                        <div className="my-2 border-t border-slate-200 dark:border-white/10" />

                        {user ? (
                            <>
                                <Link
                                    href="/dashboard"
                                    className="rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-white/5"
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    href="/dashboard/account/profile"
                                    className="rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-white/5"
                                >
                                    My Account
                                </Link>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="rounded-lg px-3 py-2 text-left text-red-600 hover:bg-slate-50 dark:text-red-400 dark:hover:bg-white/5"
                                >
                                    Logout
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-white/5"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/register"
                                    className="rounded-lg bg-cyan-600 px-3 py-2 text-white hover:bg-cyan-700"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
