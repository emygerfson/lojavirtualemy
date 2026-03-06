import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { betterFetch } from "@better-fetch/fetch";
import type { Session } from "better-auth/types";
import { headers } from "next/headers";

export async function POST(request: Request) {
    try {
        const { items, customerAddress } = await request.json();

        if (!items || items.length === 0) {
            return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
        }

        // Attempt to get user session to link the order
        const reqHeaders = await headers();
        const { data } = await betterFetch<{ session: Session; user: any }>("/api/auth/get-session", {
            baseURL: process.env.NEXT_PUBLIC_APP_URL,
            headers: { cookie: reqHeaders.get("cookie") || "" },
        });

        if (!data || !data.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const userId = data.user.id;
        let orderTotal = 0;
        const orderItemsData = [];

        // Verify products and calculate total on backend to prevent tampering
        for (const item of items) {
            const product = await prisma.product.findUnique({ where: { id: item.productId } });
            if (!product || !product.active) {
                return NextResponse.json({ error: `Product not available: ${item.productId}` }, { status: 400 });
            }
            if (product.stock < item.quantity) {
                return NextResponse.json({ error: `Insufficient stock for ${product.name}` }, { status: 400 });
            }

            const price = Number(product.price);
            orderTotal += price * item.quantity;

            orderItemsData.push({
                productId: product.id,
                quantity: item.quantity,
                price: price,
            });
        }

        // Create a pending order in database
        const order = await prisma.order.create({
            data: {
                userId,
                total: orderTotal,
                status: "PENDING",
                shippingAddress: customerAddress || {},
                items: {
                    create: orderItemsData,
                },
            },
        });

        // Create Stripe Session
        const lineItems = items.map((item: any) => ({
            price_data: {
                currency: "brl",
                product_data: {
                    name: item.name,
                    images: item.image ? [item.image] : [],
                },
                unit_amount: Math.round(Number(item.price) * 100), // Stripe expects amounts in cents
            },
            quantity: item.quantity,
        }));

        const stripeSession = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: lineItems,
            mode: "payment",
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/sucesso?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/erro`,
            metadata: {
                orderId: order.id,
            },
            customer_email: data.user.email,
        });

        // Update order with Stripe Session ID
        await prisma.order.update({
            where: { id: order.id },
            data: { stripeSessionId: stripeSession.id },
        });

        return NextResponse.json({ sessionId: stripeSession.id, url: stripeSession.url });
    } catch (error) {
        console.error("Checkout error:", error);
        return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
    }
}
