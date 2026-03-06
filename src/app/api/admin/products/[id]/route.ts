import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const data = await request.json();
        const product = await prisma.product.update({
            where: { id: params.id },
            data: {
                name: data.name,
                slug: data.slug,
                description: data.description,
                price: data.price,
                categoryId: data.categoryId,
                stock: data.stock,
                images: data.images,
                active: data.active,
            },
        });
        return NextResponse.json(product);
    } catch (error) {
        console.error("Admin product PUT error:", error);
        return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        await prisma.product.delete({
            where: { id: params.id },
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Admin product DELETE error:", error);
        return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
    }
}
