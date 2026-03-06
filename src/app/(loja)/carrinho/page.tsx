"use client";

import { useCartStore } from "@/stores/cart-store";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

export default function CarrinhoPage() {
    const [mounted, setMounted] = useState(false);
    const items = useCartStore((state) => state.items);

    useEffect(() => setMounted(true), []);

    if (!mounted) {
        return (
            <div className="container mx-auto px-4 py-12 flex justify-center">
                <div className="animate-pulse rounded-lg bg-gray-100 h-64 w-full max-w-4xl"></div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 md:px-6 py-20">
                <div className="max-w-md mx-auto text-center flex flex-col items-center">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                        <ShoppingBag className="w-10 h-10 text-gray-300" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight mb-2">Seu carrinho está vazio</h1>
                    <p className="text-gray-500 mb-8">
                        Você ainda não adicionou nenhum produto. Que tal explorar nosso catálogo?
                    </p>
                    <Link
                        href="/produtos"
                        className="bg-black text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors"
                    >
                        Ver Produtos
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 md:px-6 py-12 pb-24">
            <div className="mb-8">
                <Link href="/produtos" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-black mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Continuar Comprando
                </Link>
                <h1 className="text-3xl font-bold tracking-tight">Carrinho de Compras</h1>
                <p className="text-gray-500 mt-2">Revise seus itens antes de finalizar.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                <div className="lg:col-span-2 space-y-2">
                    {items.map((item) => (
                        <CartItem key={item.id} item={item} />
                    ))}
                </div>
                <div className="lg:col-span-1">
                    <CartSummary />
                </div>
            </div>
        </div>
    );
}
