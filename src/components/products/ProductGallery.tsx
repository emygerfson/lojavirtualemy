"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
    images: string[];
    name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
    const [mainImage, setMainImage] = useState(
        images[0] || "https://placehold.co/800x800/png?text=Sem+Imagem"
    );

    const hasImages = images && images.length > 0;

    return (
        <div className="flex flex-col gap-4">
            <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                <Image
                    src={mainImage}
                    alt={name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                />
            </div>

            {hasImages && images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                    {images.map((img, i) => (
                        <button
                            key={i}
                            onClick={() => setMainImage(img)}
                            className={cn(
                                "relative aspect-square overflow-hidden rounded-lg bg-gray-50 border-2 transition-colors",
                                mainImage === img ? "border-black" : "border-transparent hover:border-gray-200"
                            )}
                        >
                            <Image src={img} alt={`${name} ${i + 1}`} fill className="object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
