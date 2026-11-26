import { getCurrentUser, publicUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { profileSchema } from "@/lib/validation";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Please sign in to view your profile." }, { status: 401 });
  return Response.json({ user: publicUser(user) });
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Please sign in to update your profile." }, { status: 401 });

  const body: unknown = await request.json().catch(() => null);
  const result = profileSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ error: result.error.issues[0]?.message ?? "Check the form fields." }, { status: 400 });
  }

  const email = result.data.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing && existing.id !== user.id) {
    return Response.json({ error: "That email address is already in use." }, { status: 409 });
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: { ...result.data, email },
  });
  return Response.json({ user: publicUser(updated), message: "Your profile has been updated." });
}