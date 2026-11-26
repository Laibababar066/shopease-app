
import { compare } from "bcryptjs";
import { createSession, publicUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = loginSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0]?.message ?? "Enter your email and password." },
      { status: 400 }
    );
  }

  const user = await prisma.user.findUnique({
    where: { email: result.data.email.toLowerCase() },
  });

  if (!user) {
    return Response.json(
      { error: "No account found with that email." },
      { status: 404 }
    );
  }

  if (!(await compare(result.data.password, user.passwordHash))) {
    return Response.json(
      { error: "The password is incorrect." },
      { status: 401 }
    );
  }

  await createSession(user.id);

  return Response.json({ user: publicUser(user) });
}
