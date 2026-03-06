import Image from "next/image";
import { Trash2 } from "lucide-react";
import { type CartItem as ICartItem, useCartStore } from "@/stores/cart-store";
import { useEffect, useState } from "react";

interface CartItemProps {
    item: ICartItem;
}

export function CartItem({ item }: CartItemProps) {
    const [mounted, setMounted] = useState(false);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const removeItem = useCartStore((state) => state.removeItem);

    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    return (
        <div className="flex gap-4 py-6 border-b border-gray-100 last:border-0">
            <div className="relative h-24 w-24 bg-gray-50 rounded-lg overflow-hidden shrink-0">
                <Image
                    src={item.images[0] || "https://placehold.co/400x400/png?text=Sem+Imagem"}
                    alt={item.name}
                    fill
                    className="object-cover"
                />
            </div>
            <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start gap-2">
                    <h4 className="font-semibold text-gray-900 leading-snug">{item.name}</h4>
                    <span className="font-bold text-black whitespace-nowrap">
                        {new Intl.NumberFormat("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                        }).format(Number(item.price) * item.quantity)}
                    </span>
                </div>
                <div className="mt-auto pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-1 border border-gray-200 rounded-md">
                        <button
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="px-2 py-1 text-gray-500 hover:text-black transition-colors"
                            aria-label="Diminuir"
                        >
                            -
                        </button>
                        <span className="px-2 font-medium text-sm tabular-nums w-8 text-center">
                            {item.quantity}
                        </span>
                        <button
                            onClick={() => updateQuantity(item.id, Math.min(item.stock, item.quantity + 1))}
                            className="px-2 py-1 text-gray-500 hover:text-black transition-colors"
                            aria-label="Aumentar"
                            disabled={item.quantity >= item.stock}
                        >
                            +
                        </button>
                    </div>
                    <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                        aria-label="Remover"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
