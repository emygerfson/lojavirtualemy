"use client";

import { useCartStore } from "@/stores/cart-store";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function CartSummary() {
    const [mounted, setMounted] = useState(false);
    const total = useCartStore((state) => state.getTotal());
    const itemCount = useCartStore((state) => state.getItemCount());
    const pathname = usePathname();

    useEffect(() => setMounted(true), []);

    if (!mounted || itemCount === 0) return null;

    return (
        <div className="bg-gray-50 border border-gray-100 rounded-xl p-6 lg:sticky lg:top-24">
            <h3 className="text-xl font-bold tracking-tight mb-4 border-b border-gray-200 pb-4">Resumo do Pedido</h3>
            <div className="flex justify-between items-center text-gray-600 mb-2">
                <span>Subtotal</span>
                <span className="font-medium text-black">
                    {new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                    }).format(total)}
                </span>
            </div>
            <div className="flex justify-between items-center text-gray-600 mb-6 border-b border-gray-200 pb-6">
                <span>Frete</span>
                <span className="text-green-600 font-semibold text-sm tracking-wide">GRÁTIS</span>
            </div>
            <div className="flex justify-between items-center text-xl font-bold tracking-tight mb-8">
                <span>Total</span>
                <span>
                    {new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                    }).format(total)}
                </span>
            </div>

            {pathname !== "/checkout" ? (
                <Link
                    href="/checkout"
                    className="flex w-full justify-center rounded-lg bg-black px-4 py-4 text-sm font-bold text-white hover:bg-gray-800 transition-colors flex-col text-center"
                >
                    <span>Finalizar Compra</span>
                    <span className="text-xs text-gray-400 font-normal mt-1 opacity-80">Em ambiente seguro</span>
                </Link>
            ) : (
                <p className="text-center text-xs text-gray-500">
                    Você está a um passo de completar sua compra.
                </p>
            )}
        </div>
    );
}
