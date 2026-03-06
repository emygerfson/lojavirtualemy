"use client";

import { useCartStore } from "@/stores/cart-store";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { CartSummary } from "@/components/cart/CartSummary";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner"; // Assuming sonner is installed

export default function CheckoutPage() {
    const router = useRouter();
    const { data: session, isPending: isSessionLoading } = authClient.useSession();
    const items = useCartStore((state) => state.items);

    const [address, setAddress] = useState({
        street: "",
        number: "",
        city: "",
        state: "",
        zipCode: "",
    });

    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted || isSessionLoading) {
        return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-gray-300" /></div>;
    }

    if (!session) {
        router.push("/login?redirect=/checkout");
        return null;
    }

    if (items.length === 0) {
        router.push("/carrinho");
        return null;
    }

    const handleCheckout = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsCheckingOut(true);

        try {
            const formattedItems = items.map((item) => ({
                productId: item.id,
                quantity: item.quantity,
                price: item.price,
                name: item.name,
                image: item.images[0],
            }));

            const res = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ items: formattedItems, customerAddress: address }),
            });

            if (!res.ok) {
                throw new Error("Falha ao criar sessão de pagamento");
            }

            const data = await res.json();

            if (data.url) {
                window.location.href = data.url;
            }
        } catch (error) {
            console.error(error);
            toast.error("Ocorreu um erro ao processar seu pagamento. Tente novamente.");
            setIsCheckingOut(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-24">
            <div className="container mx-auto px-4 md:px-6 py-8">
                <Link href="/carrinho" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-black mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Voltar ao Carrinho
                </Link>

                <h1 className="text-3xl font-bold tracking-tight mb-8">Finalizar Pedido</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <div className="bg-white p-6 md:p-8 rounded-xl border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold mb-6">Endereço de Entrega</h2>
                            <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="col-span-1 md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">CEP</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                                            value={address.zipCode}
                                            onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                                        />
                                    </div>
                                    <div className="col-span-1 md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Rua</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                                            value={address.street}
                                            onChange={(e) => setAddress({ ...address, street: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Número</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                                            value={address.number}
                                            onChange={(e) => setAddress({ ...address, number: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Cidade</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                                            value={address.city}
                                            onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                        />
                                    </div>
                                    <div className="col-span-1 md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                                            value={address.state}
                                            onChange={(e) => setAddress({ ...address, state: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="lg:col-span-1 flex flex-col gap-6">
                        <CartSummary />

                        <button
                            form="checkout-form"
                            type="submit"
                            disabled={isCheckingOut}
                            className="w-full bg-black text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors disabled:opacity-70 flex items-center justify-center shadow-lg"
                        >
                            {isCheckingOut ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                    Processando...
                                </>
                            ) : (
                                "Pagar com Stripe"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
