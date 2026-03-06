import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, PackageCheck } from "lucide-react";
import { revalidatePath } from "next/cache";

export default async function AdminOrderDetailPage({
    params,
}: {
    params: { id: string };
}) {
    const order = await prisma.order.findUnique({
        where: { id: params.id },
        include: {
            user: true,
            items: { include: { product: true } }
        }
    });

    if (!order) notFound();

    async function updateStatus(formData: FormData) {
        "use server";
        const status = formData.get("status") as any;

        await prisma.order.update({
            where: { id: order!.id },
            data: { status },
        });

        revalidatePath(`/admin/pedidos/${order!.id}`);
        revalidatePath(`/admin/pedidos`);
    }

    return (
        <div className="max-w-4xl space-y-8">
            <Link href="/admin/pedidos" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-black transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar para Lista
            </Link>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200 pb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                        Pedido <span className="text-gray-400 font-mono text-xl">#{order.id}</span>
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Realizado em {new Date(order.createdAt).toLocaleString("pt-BR")}
                    </p>
                </div>

                <form action={updateStatus} className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
                    <label className="text-sm font-medium text-gray-700 px-2">Status:</label>
                    <select
                        name="status"
                        defaultValue={order.status}
                        className="bg-gray-50 border border-gray-200 text-sm rounded-md px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-black font-semibold uppercase tracking-wider"
                    >
                        <option value="PENDING">PENDING</option>
                        <option value="PAID">PAID</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELED">CANCELED</option>
                    </select>
                    <button type="submit" className="bg-black text-white px-4 py-1.5 rounded-md text-sm font-bold hover:bg-gray-800 transition">
                        Atualizar
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Customer Data */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><PackageCheck className="w-5 h-5 text-gray-400" /> Detalhes do Cliente</h2>
                    <div className="space-y-3 text-sm">
                        <div><span className="text-gray-500 block mb-0.5">Nome</span><span className="font-medium text-gray-900">{order.user.name}</span></div>
                        <div><span className="text-gray-500 block mb-0.5">Email</span><span className="font-medium text-gray-900">{order.user.email}</span></div>
                        {/* If we had address in schema, show here */}
                        <div className="pt-4 border-t border-gray-100 mt-4"><span className="text-gray-500 block mb-0.5">Sessão Stripe</span><span className="font-mono text-xs text-gray-500 break-all">{order.stripeSessionId || "N/A"}</span></div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <h2 className="text-lg font-bold mb-4">Resumo Financeiro</h2>
                    <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>{new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(order.total))}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Frete</span>
                            <span className="text-green-600">Grátis</span>
                        </div>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-200 text-xl font-bold">
                        <span>Total</span>
                        <span>{new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(order.total))}</span>
                    </div>
                </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden mt-8">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                    <h2 className="text-lg font-bold">Itens do Pedido ({order.items.length})</h2>
                </div>
                <div className="divide-y divide-gray-100">
                    {order.items.map((item) => (
                        <div key={item.id} className="flex px-6 py-4 items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden shrink-0">
                                    <img src={item.product?.images[0] || "https://placehold.co/100x100"} alt="Produto" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">{item.product?.name || "Produto Removido"}</h4>
                                    <p className="text-sm text-gray-500">Unidades: <span className="font-medium text-black px-1">{item.quantity}</span> x {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(item.price))}</p>
                                </div>
                            </div>
                            <div className="font-bold text-gray-900 tabular-nums">
                                {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(item.price) * item.quantity)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
