import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { betterFetch } from "@better-fetch/fetch";
import type { Session } from "better-auth/types";
import { headers } from "next/headers";

export async function GET() {
    try {
        const reqHeaders = await headers();
        const { data } = await betterFetch<{ session: Session; user: any }>("/api/auth/get-session", {
            baseURL: process.env.NEXT_PUBLIC_APP_URL,
            headers: { cookie: reqHeaders.get("cookie") || "" },
        });

        if (!data || !data.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const orders = await prisma.order.findMany({
            where: { userId: data.user.id },
            include: {
                items: {
                    include: { product: true },
                },
            },
            orderBy: { createdAt: "desc" },
        });

        return NextResponse.json(orders);
    } catch (error) {
        console.error("Error fetching orders:", error);
        return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
    }
}
