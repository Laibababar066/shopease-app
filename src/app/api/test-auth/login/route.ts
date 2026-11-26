
import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { createSession, publicUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const expectedSecret = process.env.E2E_TEST_SECRET;
  const providedSecret = request.headers.get("x-e2e-secret") ?? "";
  const testEmail = process.env.E2E_TEST_EMAIL;

  if (
    !expectedSecret ||
    !testEmail ||
    Buffer.byteLength(providedSecret) !== Buffer.byteLength(expectedSecret) ||
    !timingSafeEqual(Buffer.from(providedSecret), Buffer.from(expectedSecret))
  ) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: testEmail.toLowerCase() },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Test account not found" },
        { status: 404 }
      );
    }

    await createSession(user.id);

    return NextResponse.json({ user: publicUser(user) });
  } catch (error) {
    console.error("E2E authentication failed:", error);
    return NextResponse.json(
      { error: "Test authentication failed" },
      { status: 500 }
    );
  }
}
