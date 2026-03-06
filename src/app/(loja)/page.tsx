import { prisma } from "@/lib/prisma";
import { ProductGrid } from "@/components/products/ProductGrid";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
    title: "A sua Loja Digital",
};

export default async function HomePage() {
    const products = await prisma.product.findMany({
        where: { active: true },
        take: 8,
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="flex flex-col gap-16 pb-16">
            <section className="bg-gray-50 py-20 px-4 md:px-6">
                <div className="container mx-auto text-center max-w-3xl">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
                        O melhor para você, <br /> direto na sua casa.
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 mb-8">
                        Descubra nossa nova coleção de eletrônicos e vestuários selecionados com a maior qualidade para o seu dia a dia.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/produtos"
                            className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center gap-2"
                        >
                            Comprar Agora <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Destaques</h2>
                    <Link href="/produtos" className="text-sm font-medium text-gray-600 hover:text-black hover:underline transition-all">
                        Ver todos
                    </Link>
                </div>

                <ProductGrid products={products} />
            </section>
        </div>
    );
}
