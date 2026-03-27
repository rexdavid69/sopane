import { router, usePage } from '@inertiajs/react';
import React, { createContext, useContext, useState } from 'react';

export interface CartItem {
    id: number;
    name: string;
    price: number | null;
    image?: string | null;
    quantity: number;
    sku?: string | null;
    manufacturer?: string | null;
}

interface PageProps {
    cart?: {
        items: CartItem[];
        count: number;
        total: number;
        hasUnpricedItems: boolean;
        hasOnlyPricedItems: boolean;
        canCheckout: boolean;
    };
    [key: string]: unknown;
}

interface CartContextType {
    cart: CartItem[];
    isCartOpen: boolean;
    addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    clearCart: () => void;
    getItemQuantity: (id: number) => number;
    openCart: () => void;
    closeCart: () => void;
    toggleCart: () => void;
    cartCount: number;
    cartTotal: number;
    hasUnpricedItems: boolean;
    hasOnlyPricedItems: boolean;
    canCheckout: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const page = usePage<PageProps>();
    const [isCartOpen, setIsCartOpen] = useState(false);

    const cart = page.props.cart?.items ?? [];
    const cartCount = page.props.cart?.count ?? 0;
    const cartTotal = page.props.cart?.total ?? 0;
    const hasUnpricedItems = page.props.cart?.hasUnpricedItems ?? false;
    const hasOnlyPricedItems = page.props.cart?.hasOnlyPricedItems ?? false;
    const canCheckout = page.props.cart?.canCheckout ?? false;

    const addToCart = (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
        router.post(
            '/cart',
            {
                product_id: item.id,
                quantity,
            },
            {
                preserveScroll: true,
                onSuccess: () => setIsCartOpen(true),
            },
        );
    };

    const removeFromCart = (id: number) => {
        router.delete(`/cart/${id}`, {
            preserveScroll: true,
        });
    };

    const updateQuantity = (id: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(id);
            return;
        }

        router.patch(
            `/cart/${id}`,
            { quantity },
            {
                preserveScroll: true,
            },
        );
    };

    const clearCart = () => {
        router.delete('/cart', {
            preserveScroll: true,
        });
    };

    const getItemQuantity = (id: number) => {
        return cart.find((item) => item.id === id)?.quantity ?? 0;
    };

    const openCart = () => setIsCartOpen(true);
    const closeCart = () => setIsCartOpen(false);
    const toggleCart = () => setIsCartOpen((prev) => !prev);

    const value: CartContextType = {
        cart,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
        openCart,
        closeCart,
        toggleCart,
        cartCount,
        cartTotal,
        hasUnpricedItems,
        hasOnlyPricedItems,
        canCheckout,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }

    return context;
}
