"use client";

import { XCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ErroPage() {
    const searchParams = useSearchParams();
    const errorMessage = searchParams.get("message") || "Ocorreu um erro ao processar o seu pagamento no Stripe.";

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <XCircle className="w-10 h-10 text-red-600" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight mb-4">Pagamento Não Concluído</h1>
            <p className="text-gray-600 max-w-md mx-auto mb-8">
                {errorMessage}
                <br /><br />
                Você pode tentar realizar o pagamento novamente se desejar.
            </p>

            <div className="flex gap-4">
                <Link
                    href="/checkout"
                    className="bg-black text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors"
                >
                    Tentar Novamente
                </Link>
                <Link
                    href="/carrinho"
                    className="bg-gray-100 text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors"
                >
                    Voltar ao Carrinho
                </Link>
            </div>
        </div>
    );
}
