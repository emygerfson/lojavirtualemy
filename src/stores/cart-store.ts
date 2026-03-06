import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@prisma/client";

export interface CartItem extends Product {
    quantity: number;
}

interface CartStore {
    items: CartItem[];
    addItem: (product: Product, quantity?: number) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getTotal: () => number;
    getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (product: Product, quantity = 1) => {
                set((state) => {
                    const existingItem = state.items.find((i) => i.id === product.id);
                    if (existingItem) {
                        return {
                            items: state.items.map((i) =>
                                i.id === product.id
                                    ? { ...i, quantity: i.quantity + quantity }
                                    : i
                            ),
                        };
                    }
                    return { items: [...state.items, { ...product, quantity }] };
                });
            },
            removeItem: (productId: string) => {
                set((state) => ({
                    items: state.items.filter((i) => i.id !== productId),
                }));
            },
            updateQuantity: (productId: string, quantity: number) => {
                set((state) => ({
                    items: state.items.map((i) =>
                        i.id === productId ? { ...i, quantity: Math.max(1, quantity) } : i
                    ),
                }));
            },
            clearCart: () => set({ items: [] }),
            getTotal: () => {
                return get().items.reduce(
                    (total, item) => total + Number(item.price) * item.quantity,
                    0
                );
            },
            getItemCount: () => {
                return get().items.reduce((count, item) => count + item.quantity, 0);
            },
        }),
        {
            name: "emyflix-cart", // localStorage key
        }
    )
);
