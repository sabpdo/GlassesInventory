import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isUserAdmin } from "@/lib/admin";
import { officeForUser } from "@/lib/office";
import { getUserLogin } from "@/lib/users";

export type AuthCheck =
  | { ok: true; userId: string; email: string; officeId: string; officeName: string; isAdmin: boolean }
  | { ok: false; response: NextResponse };

async function currentUser(): Promise<AuthCheck> {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) return { ok: false, response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || !user.active) return { ok: false, response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  const office = await officeForUser(user.id);
  return { ok: true, userId: user.id, email: getUserLogin(user), officeId: office.id, officeName: office.name, isAdmin: isUserAdmin(user) };
}

export async function requireUser(): Promise<AuthCheck> { return currentUser(); }

export async function requireAdmin(): Promise<AuthCheck> {
  const auth = await currentUser();
  if (!auth.ok) return auth;
  if (!auth.isAdmin) return { ok: false, response: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  return auth;
}
