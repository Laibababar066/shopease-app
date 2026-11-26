import { randomBytes } from "node:crypto";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkoutSchema } from "@/lib/validation";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Please sign in to view your orders." }, { status: 401 });

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  return Response.json({ orders });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Please sign in before placing your order." }, { status: 401 });

  const body: unknown = await request.json().catch(() => null);
  const result = checkoutSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ error: result.error.issues[0]?.message ?? "Check the checkout fields." }, { status: 400 });
  }
  if (new Set(result.data.items.map((item) => item.productId)).size !== result.data.items.length) {
    return Response.json({ error: "Your cart contains duplicate products. Please refresh and try again." }, { status: 400 });
  }

  try {
    const order = await prisma.$transaction(async (transaction) => {
      const productIds = result.data.items.map((item) => item.productId);
      const products = await transaction.product.findMany({ where: { id: { in: productIds } } });
      if (products.length !== productIds.length) throw new Error("A product in your cart is no longer available.");

      const productsById = new Map(products.map((product) => [product.id, product]));
      const orderItems = result.data.items.map((item) => {
        const product = productsById.get(item.productId);
        if (!product) throw new Error("A product in your cart is no longer available.");
        if (product.stock < item.quantity) throw new Error(`${product.name} does not have enough stock for that quantity.`);
        return { product, quantity: item.quantity };
      });

      const subtotalCents = orderItems.reduce((sum, item) => sum + item.product.priceCents * item.quantity, 0);
      const shippingCents = subtotalCents >= 10000 ? 0 : 950;
      const createdOrder = await transaction.order.create({
        data: {
          orderNumber: `SE-${Date.now()}-${randomBytes(2).toString("hex").toUpperCase()}`,
          userId: user.id,
          subtotalCents,
          shippingCents,
          totalCents: subtotalCents + shippingCents,
          paymentMethod: result.data.paymentMethod,
          fullName: result.data.fullName,
          email: result.data.email.toLowerCase(),
          phone: result.data.phone,
          address: result.data.address,
          city: result.data.city,
          postalCode: result.data.postalCode,
          items: {
            create: orderItems.map(({ product, quantity }) => ({
              productId: product.id,
              productName: product.name,
              unitPriceCents: product.priceCents,
              quantity,
            })),
          },
        },
        include: { items: true },
      });

      for (const { product, quantity } of orderItems) {
        const updated = await transaction.product.updateMany({
          where: { id: product.id, stock: { gte: quantity } },
          data: { stock: { decrement: quantity } },
        });
        if (updated.count !== 1) throw new Error(`${product.name} is no longer available in that quantity.`);
      }
      return createdOrder;
    });

    return Response.json({ order }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "We could not place your order. Please try again.";
    const status = message.includes("stock") || message.includes("available") ? 409 : 500;
    if (status === 500) console.error("Order placement failed", error);
    return Response.json({ error: message }, { status });
  }
}