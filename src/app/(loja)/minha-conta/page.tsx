"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, Package } from "lucide-react";

export default function MinhaContaPage() {
    const router = useRouter();
    const { data: session } = authClient.useSession();
    const [orders, setOrders] = useState<any[]>([]);

    useEffect(() => {
        async function fetchOrders() {
            const res = await fetch("/api/orders");
            if (res.ok) {
                const data = await res.json();
                setOrders(data);
            }
        }
        if (session) fetchOrders();
    }, [session]);

    const handleLogout = async () => {
        await authClient.signOut();
        router.push("/login");
        router.refresh();
    };

    if (!session) return null;

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar/Profile */}
                <div className="w-full md:w-1/3">
                    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                        <h2 className="text-xl font-bold tracking-tight mb-2">Meu Perfil</h2>
                        <div className="space-y-4 mb-8">
                            <div>
                                <p className="text-sm text-gray-500">Nome</p>
                                <p className="font-medium">{session.user.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="font-medium">{session.user.email}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-red-600 font-medium hover:text-red-700 transition"
                        >
                            <LogOut className="w-4 h-4" />
                            Sair da conta
                        </button>
                    </div>
                </div>

                {/* Orders list */}
                <div className="w-full md:w-2/3">
                    <h2 className="text-2xl font-bold tracking-tight mb-6">Meus Pedidos</h2>

                    {orders.length === 0 ? (
                        <div className="bg-gray-50 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 text-center border dashed border-gray-200">
                            <Package className="w-12 h-12 mb-4 text-gray-400" />
                            <p>Você ainda não tem nenhum pedido.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div key={order.id} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm flex flex-col gap-4">
                                    <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                                        <div>
                                            <p className="text-sm text-gray-500">Pedido #{order.id.slice(0, 8)}</p>
                                            <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString("pt-BR")}</p>
                                        </div>
                                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100">
                                            {order.status === "PAID" ? "Pago" : "Aguardando"}
                                        </span>
                                    </div>
                                    <div>
                                        {order.items.map((item: any) => (
                                            <div key={item.id} className="flex justify-between text-sm py-2">
                                                <span>{item.quantity}x {item.product.name}</span>
                                                <span className="font-medium">
                                                    {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(item.price))}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-end pt-4 border-t border-gray-50 text-lg font-bold">
                                        Total: {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(order.total))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
