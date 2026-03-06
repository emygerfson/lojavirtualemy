export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { Package, TrendingUp, Users, CreditCard } from "lucide-react";

export default async function AdminDashboardPage() {
    const [productsCount, ordersCount, usersCount, pendingOrdersCount] = await Promise.all([
        prisma.product.count(),
        prisma.order.count(),
        prisma.user.count(),
        prisma.order.count({ where: { status: "PENDING" } }),
    ]);

    const recentOrders = await prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, email: true } } },
    });

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight mb-8">Visão Geral</h1>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                    <div className="bg-blue-50 text-blue-600 p-3 rounded-lg"><TrendingUp className="w-6 h-6" /></div>
                    <div><p className="text-sm font-medium text-gray-500">Pedidos Totais</p><p className="text-2xl font-bold">{ordersCount}</p></div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                    <div className="bg-orange-50 text-orange-600 p-3 rounded-lg"><CreditCard className="w-6 h-6" /></div>
                    <div><p className="text-sm font-medium text-gray-500">Aguardando Pgto</p><p className="text-2xl font-bold">{pendingOrdersCount}</p></div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                    <div className="bg-purple-50 text-purple-600 p-3 rounded-lg"><Package className="w-6 h-6" /></div>
                    <div><p className="text-sm font-medium text-gray-500">Produtos</p><p className="text-2xl font-bold">{productsCount}</p></div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                    <div className="bg-green-50 text-green-600 p-3 rounded-lg"><Users className="w-6 h-6" /></div>
                    <div><p className="text-sm font-medium text-gray-500">Usuários</p><p className="text-2xl font-bold">{usersCount}</p></div>
                </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl shadow-sm mt-8 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                    <h2 className="text-lg font-bold">Últimos Pedidos</h2>
                </div>
                <div className="divide-y divide-gray-100">
                    {recentOrders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-6">
                            <div className="flex flex-col gap-1">
                                <span className="font-medium text-sm">Pedido #{order.id.slice(0, 8)}</span>
                                <span className="text-xs text-gray-500">{order.user.name} • {order.user.email}</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="font-mono text-sm font-medium text-black">
                                    {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(order.total))}
                                </span>
                                <span className="px-3 py-1 bg-gray-100 text-xs font-semibold rounded-full uppercase tracking-wider">
                                    {order.status}
                                </span>
                            </div>
                        </div>
                    ))}
                    {recentOrders.length === 0 && (
                        <p className="p-6 text-center text-gray-500 text-sm">Nenhum pedido recente.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
