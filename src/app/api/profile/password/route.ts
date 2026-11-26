import { compare, hash } from "bcryptjs";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { passwordChangeSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Please sign in to change your password." }, { status: 401 });

  const body: unknown = await request.json().catch(() => null);
  const result = passwordChangeSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ error: result.error.issues[0]?.message ?? "Check the form fields." }, { status: 400 });
  }
  if (!(await compare(result.data.currentPassword, user.passwordHash))) {
    return Response.json({ error: "Your current password is incorrect." }, { status: 401 });
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await hash(result.data.newPassword, 10) },
  });
  return Response.json({ message: "Your password has been changed." });
}