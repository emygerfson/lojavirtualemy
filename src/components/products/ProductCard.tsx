import Link from "next/link";
import Image from "next/image";
import { Product } from "@prisma/client";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const imageUrl = product.images[0] || "https://placehold.co/600x600/png?text=Sem+Imagem";

    return (
        <Link
            href={`/produtos/${product.slug}`}
            className="group rounded-lg border border-gray-100 bg-white p-4 transition-all duration-200 hover:shadow-sm hover:scale-[1.02] flex flex-col"
        >
            <div className="aspect-square relative overflow-hidden rounded-md bg-gray-50 mb-4">
                <Image
                    src={imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>
            <div className="flex flex-col flex-1">
                <h3 className="font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
                <p className="mt-1 text-sm text-gray-500 line-clamp-1">{product.description}</p>
                <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-lg font-semibold text-black">
                        {new Intl.NumberFormat("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                        }).format(Number(product.price))}
                    </span>
                </div>
            </div>
        </Link>
    );
}
