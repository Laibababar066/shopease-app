import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_request: Request, context: { params: Promise<{ orderNumber: string }> }) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Please sign in to view this order." }, { status: 401 });

  const { orderNumber } = await context.params;
  const order = await prisma.order.findFirst({
    where: { orderNumber, userId: user.id },
    include: { items: true },
  });
  if (!order) return Response.json({ error: "Order not found." }, { status: 404 });
  return Response.json({ order });
}