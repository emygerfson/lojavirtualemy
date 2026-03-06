import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { status } = await request.json();
        const order = await prisma.order.update({
            where: { id: params.id },
            data: { status },
        });
        return NextResponse.json(order);
    } catch (error) {
        console.error("Admin order PUT error:", error);
        return NextResponse.json({ error: "Failed to update order status" }, { status: 500 });
    }
}
