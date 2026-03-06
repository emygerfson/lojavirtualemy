"use client";

import Link from "next/link";
import { ShoppingCart, Menu, Search, User } from "lucide-react";
import { useCartStore } from "@/stores/cart-store";
import { useEffect, useState } from "react";

export function Header() {
    const itemCount = useCartStore((state) => state.getItemCount());
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-xl font-bold tracking-tight">EmyFlix</span>
                    </Link>
                    <nav className="hidden md:flex gap-6">
                        <Link href="/produtos" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
                            Todos os Produtos
                        </Link>
                        <Link href="/produtos?categoria=eletronicos" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
                            Eletrônicos
                        </Link>
                        <Link href="/produtos?categoria=roupas" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
                            Roupas
                        </Link>
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors">
                        <Search className="h-5 w-5 text-gray-600" />
                        <span className="sr-only">Buscar</span>
                    </button>

                    <Link href="/minha-conta" className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors">
                        <User className="h-5 w-5 text-gray-600" />
                        <span className="sr-only">Minha Conta</span>
                    </Link>

                    <Link href="/carrinho" className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors">
                        <ShoppingCart className="h-5 w-5 text-gray-600" />
                        {mounted && itemCount > 0 && (
                            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] font-bold text-white">
                                {itemCount}
                            </span>
                        )}
                        <span className="sr-only">Carrinho</span>
                    </Link>

                    <button className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors">
                        <Menu className="h-5 w-5 text-gray-600" />
                        <span className="sr-only">Menu lateral</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
