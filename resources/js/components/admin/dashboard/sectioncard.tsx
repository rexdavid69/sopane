/* eslint-disable @typescript-eslint/consistent-type-imports */
import { ReactNode } from 'react';

interface SectionCardProps {
    title: string;
    description?: string;
    children: ReactNode;
    action?: ReactNode;
    className?: string;
}

export default function SectionCard({
    title,
    description,
    children,
    action,
    className = '',
}: SectionCardProps) {
    return (
        <section
            className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}
        >
            <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {title}
                    </h3>

                    {description ? (
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            {description}
                        </p>
                    ) : null}
                </div>

                {action ? <div>{action}</div> : null}
            </div>

            {children}
        </section>
    );
}
