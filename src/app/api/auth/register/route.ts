import { hash } from "bcryptjs";
import { createSession, publicUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = registerSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ error: result.error.issues[0]?.message ?? "Check the form fields." }, { status: 400 });
  }

  const email = result.data.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return Response.json({ error: "An account with this email already exists." }, { status: 409 });

  try {
    const user = await prisma.user.create({
      data: { name: result.data.name, email, passwordHash: await hash(result.data.password, 10) },
    });
    await createSession(user.id);
    return Response.json({ user: publicUser(user) }, { status: 201 });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      return Response.json({ error: "An account with this email already exists." }, { status: 409 });
    }
    console.error("Registration failed", error);
    return Response.json({ error: "We could not create your account. Please try again." }, { status: 500 });
  }
}