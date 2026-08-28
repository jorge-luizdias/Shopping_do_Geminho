import React, { createContext, useContext, useMemo, useState } from 'react';
const CartContext = createContext(undefined);
export const CartProvider = ({ children }) => {
    const [items, setItems] = useState([]);
    const addToCart = (product) => {
        setItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.productId === product.id);
            if (existingItem) {
                return currentItems.map((item) => item.productId === product.id
                    ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
                    : item);
            }
            return [
                ...currentItems,
                {
                    productId: product.id,
                    name: product.name,
                    price: product.promotionalPrice ?? product.price,
                    image: product.image,
                    quantity: 1,
                },
            ];
        });
    };
    const removeFromCart = (productId) => {
        setItems((currentItems) => currentItems.filter((item) => item.productId !== productId));
    };
    const updateQuantity = (productId, nextQuantity) => {
        setItems((currentItems) => currentItems
            .map((item) => item.productId === productId ? { ...item, quantity: Math.max(0, nextQuantity) } : item)
            .filter((item) => item.quantity > 0));
    };
    const clearCart = () => {
        setItems([]);
    };
    const itemCount = useMemo(() => items.reduce((total, item) => total + item.quantity, 0), [items]);
    const subtotal = useMemo(() => items.reduce((total, item) => total + item.price * item.quantity, 0), [items]);
    const total = subtotal;
    const value = useMemo(() => ({
        items,
        itemCount,
        subtotal,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
    }), [items, itemCount, subtotal, total]);
    return React.createElement(CartContext.Provider, { value: value }, children);
};
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
