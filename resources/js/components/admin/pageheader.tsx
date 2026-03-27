/* eslint-disable @typescript-eslint/consistent-type-imports */
import { ReactNode } from 'react';

interface PageHeaderProps {
    eyebrow?: string;
    title: string;
    description?: string;
    actions?: ReactNode;
}

export default function PageHeader({
    eyebrow,
    title,
    description,
    actions,
}: PageHeaderProps) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    {eyebrow && (
                        <p className="text-sm uppercase tracking-[0.2em] text-cyan-600">
                            {eyebrow}
                        </p>
                    )}

                    <h2 className="text-2xl font-bold">{title}</h2>

                    {description && (
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            {description}
                        </p>
                    )}
                </div>

                {actions && <div>{actions}</div>}
            </div>
        </div>
    );
}
