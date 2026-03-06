import { prisma } from "@/lib/prisma";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Suspense } from "react";

export const metadata = {
    title: "Produtos | EmyFlix",
    description: "Confira todos os nossos produtos.",
};

export default async function ProdutosPage({
    searchParams,
}: {
    searchParams: { categoria?: string; search?: string };
}) {
    const { categoria, search } = searchParams;

    const where: any = { active: true };

    if (categoria) {
        const category = await prisma.category.findUnique({
            where: { slug: categoria },
        });
        if (category) {
            where.categoryId = category.id;
        }
    }

    if (search) {
        where.OR = [
            { name: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
        ];
    }

    const products = await prisma.product.findMany({
        where,
        orderBy: { createdAt: "desc" },
        include: { category: true },
    });

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight mb-2">
                    {categoria ? `Categoria: ${categoria}` : "Todos os Produtos"}
                </h1>
                {search && (
                    <p className="text-gray-500">Resultados para "{search}"</p>
                )}
            </div>

            <Suspense fallback={<div className="py-12 text-center">Carregando produtos...</div>}>
                <ProductGrid products={products} />
            </Suspense>
        </div>
    );
}
