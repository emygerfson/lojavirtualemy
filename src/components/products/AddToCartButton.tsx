"use client";

import { useState } from "react";
import { useCartStore } from "@/stores/cart-store";
import { ShoppingCart } from "lucide-react";
import { Product } from "@prisma/client";
import { toast } from "sonner"; // we'll use sonner for toasts, or just custom

interface AddToCartButtonProps {
    product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
    const [quantity, setQuantity] = useState(1);
    const addItem = useCartStore((state) => state.addItem);

    const handleAdd = () => {
        addItem(product, quantity);
        alert(`${product.name} adicionado ao carrinho!`);
        // Ideally replace alert with a toast component like Sonner
    };

    return (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="flex items-center justify-between border border-gray-200 rounded-lg bg-white h-12 w-32 px-4 shadow-sm">
                <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="text-gray-500 hover:text-black transition-colors px-2 py-1"
                    aria-label="Decrease"
                >
                    -
                </button>
                <span className="font-medium tabular-nums">{quantity}</span>
                <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="text-gray-500 hover:text-black transition-colors px-2 py-1"
                    aria-label="Increase"
                    disabled={quantity >= product.stock}
                >
                    +
                </button>
            </div>

            <button
                onClick={handleAdd}
                className="flex-1 bg-black text-white hover:bg-gray-800 transition-colors h-12 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm"
            >
                <ShoppingCart className="w-5 h-5" />
                Adicionar ao Carrinho
            </button>
        </div>
    );
}
