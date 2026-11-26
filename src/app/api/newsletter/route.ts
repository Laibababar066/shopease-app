import { prisma } from "@/lib/prisma";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  let body: unknown;
  if (contentType.includes("application/json")) {
    body = await request.json().catch(() => null);
  } else {
    const formData = await request.formData().catch(() => null);
    body = formData ? { email: formData.get("email") } : null;
  }

  const result = newsletterSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ error: result.error.issues[0]?.message ?? "Enter a valid email address." }, { status: 400 });
  }

  await prisma.newsletterSubscriber.upsert({
    where: { email: result.data.email.toLowerCase() },
    update: {},
    create: { email: result.data.email.toLowerCase() },
  });
  return Response.json({ message: "You are on the list. Thanks for joining us." }, { status: 201 });
}