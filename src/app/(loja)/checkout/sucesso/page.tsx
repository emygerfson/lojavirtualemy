"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/stores/cart-store";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function SucessoPage() {
    const clearCart = useCartStore((state) => state.clearCart);
    const searchParams = useSearchParams();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // When successful payment hits this page, we clear local cart
        clearCart();
    }, [clearCart]);

    if (!mounted) return null;

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight mb-4">Pagamento Confirmado!</h1>
            <p className="text-gray-600 max-w-md mx-auto mb-8">
                Seu pedido foi processado com sucesso. Você receberá um e-mail com os detalhes da compra e rastreamento em breve.
            </p>

            <div className="flex gap-4">
                <Link
                    href="/minha-conta"
                    className="bg-black text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors"
                >
                    Ver Meus Pedidos
                </Link>
                <Link
                    href="/"
                    className="bg-gray-100 text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors"
                >
                    Voltar a Loja
                </Link>
            </div>
        </div>
    );
}
