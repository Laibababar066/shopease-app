import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ error: result.error.issues[0]?.message ?? "Check the form fields." }, { status: 400 });
  }

  await prisma.contactMessage.create({ data: result.data });
  return Response.json({ message: "Thanks for reaching out. We will be in touch soon." }, { status: 201 });
}