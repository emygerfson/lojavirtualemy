import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const products = await prisma.product.findMany({
            include: { category: true },
            orderBy: { createdAt: "desc" },
        });
        return NextResponse.json(products);
    } catch (error) {
        console.error("Admin products GET error:", error);
        return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const product = await prisma.product.create({
            data: {
                name: data.name,
                slug: data.slug,
                description: data.description,
                price: data.price,
                categoryId: data.categoryId,
                stock: data.stock,
                images: data.images || [],
                active: data.active ?? true,
            },
        });
        return NextResponse.json(product, { status: 201 });
    } catch (error) {
        console.error("Admin product POST error:", error);
        return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
    }
}
