import type { PropsWithChildren } from 'react';
import AdminSidebar from '@/components/admin/adminsidebar';
import AdminTopbar from '@/components/admin/admintopbar';

interface AdminShellProps extends PropsWithChildren {
    title?: string;
}

export default function AdminShell({ children, title }: AdminShellProps) {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <div className="flex min-h-screen">
                <AdminSidebar />

                <div className="flex min-h-screen flex-1 flex-col">
                    <AdminTopbar title={title} />

                    <main className="flex-1 p-4 md:p-6 lg:p-8">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
