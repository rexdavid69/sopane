/* eslint-disable @typescript-eslint/consistent-type-imports */
import { ReactNode } from 'react';

interface StatCardProps {
    title: string;
    value: number | string;
    icon?: ReactNode;
    hint?: string;
}

export default function StatCard({
    title,
    value,
    icon,
    hint,
}: StatCardProps) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        {title}
                    </p>
                    <p className="mt-2 text-3xl font-bold tracking-tight">
                        {value}
                    </p>
                </div>

                {icon && (
                    <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800">
                        {icon}
                    </div>
                )}
            </div>

            {hint && (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    {hint}
                </p>
            )}
        </div>
    );
}
