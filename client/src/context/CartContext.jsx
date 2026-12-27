import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

const stockLimit = (stock) => (stock > 0 ? stock : Infinity);

export function CartProvider({ children }) {
    const [items, setItems] = useState(() => {
        try {
            const saved = localStorage.getItem('cartItems');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(items));
    }, [items]);

    const addToCart = (product, quantity = 1) => {
        setItems((prev) => {
            const limit = stockLimit(product.stock);
            const exists = prev.find((i) => i._id === product._id);

            if (exists) {
                return prev.map((i) =>
                    i._id === product._id
                        ? {
                            ...i,
                            stock: product.stock,
                            quantity: Math.min(i.quantity + quantity, limit),
                        }
                        : i
                );
            }

            return [
                ...prev,
                {
                    _id: product._id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    category: product.category,
                    stock: product.stock,
                    quantity: Math.min(quantity, limit),
                },
            ];
        });
    };

    const updateQty = (id, quantity) => {
        if (quantity < 1) return;
        setItems((prev) =>
            prev.map((i) =>
                i._id === id
                    ? { ...i, quantity: Math.min(quantity, stockLimit(i.stock)) }
                    : i
            )
        );
    };

    const removeFromCart = (id) => {
        setItems((prev) => prev.filter((i) => i._id !== id));
    };

    const clearCart = () => setItems([]);

    const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const cartTotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    return (
        <CartContext.Provider
            value={{ items, addToCart, updateQty, removeFromCart, clearCart, cartCount, cartTotal }}
        >
            {children}
        </CartContext.Provider>
    );
}