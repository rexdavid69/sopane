/* eslint-disable @typescript-eslint/consistent-type-imports */
import { PropsWithChildren } from 'react';
import AdminShell from '@/components/admin/adminshell';

interface AdminLayoutProps extends PropsWithChildren {
    title?: string;
}

export default function AdminLayout({ children, title }: AdminLayoutProps) {
    return <AdminShell title={title}>{children}</AdminShell>;
}
