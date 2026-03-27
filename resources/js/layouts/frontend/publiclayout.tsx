// /layouts/PublicLayout.tsx
import React from 'react';
import CartDrawer from '@/components/frontend/cartdrawer';
import Footer from '@/components/frontend/footer';
import Navbar from '@/components/frontend/navbar';


interface PublicLayoutProps {
  children: React.ReactNode;
}

const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">

            {/* Global Navbar */}
            <Navbar />
 <CartDrawer />
            {/* Page Content */}
            <main className="flex-1">
                {children}
            </main>

            {/* Global Footer */}
            <Footer />

        </div>
  );
};

export default PublicLayout;
