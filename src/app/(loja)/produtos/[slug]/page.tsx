import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductGallery } from "@/components/products/ProductGallery";
import { AddToCartButton } from "@/components/products/AddToCartButton";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const product = await prisma.product.findUnique({
        where: { slug: resolvedParams.slug },
    });

    if (!product) {
        return { title: "Produto não encontrado | EmyFlix" };
    }

    return {
        title: `${product.name} | EmyFlix`,
        description: product.description,
    };
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const resolvedParams = await params;
    const product = await prisma.product.findUnique({
        where: { slug: resolvedParams.slug },
        include: { category: true },
    });

    if (!product || !product.active) {
        notFound();
    }

    const stockWarning = product.stock > 0 && product.stock <= 5;
    const isOutOfStock = product.stock === 0;

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                {/* Product Images */}
                <div className="col-span-1">
                    <ProductGallery images={product.images} name={product.name} />
                </div>

                {/* Product Info */}
                <div className="col-span-1 flex flex-col pt-4">
                    <div className="mb-2 text-sm text-gray-500 uppercase tracking-widest font-semibold">
                        {product.category.name}
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        {product.name}
                    </h1>

                    <div className="text-3xl font-semibold mb-6">
                        {new Intl.NumberFormat("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                        }).format(Number(product.price))}
                    </div>

                    <div className="prose prose-gray mb-8">
                        <p className="text-base text-gray-600 leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    {/* Action Area */}
                    <div className="mt-auto border-t border-gray-100 pt-8">
                        {stockWarning && (
                            <div className="mb-4 text-orange-600 font-medium text-sm flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-orange-600 relative inline-flex animate-pulse"></span>
                                Restam apenas {product.stock} unidades em estoque!
                            </div>
                        )}

                        {isOutOfStock ? (
                            <div className="w-full bg-gray-100 text-gray-400 py-4 rounded-lg font-bold text-center">
                                Produto Esgotado
                            </div>
                        ) : (
                            <AddToCartButton product={product} />
                        )}

                        <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-500 font-medium">
                            <div className="flex flex-col gap-1">
                                <span>Frete Seguro</span>
                                <span className="text-gray-400 font-normal">Entrega blindada e rastreada.</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span>Troca Grátis</span>
                                <span className="text-gray-400 font-normal">Em até 30 dias após recebimento.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
