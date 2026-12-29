import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import { loginTaken, parseLoginInput } from "@/lib/users";
import { ensureOriginalOffice } from "@/lib/office";

const schema = z.object({
  officeName: z.string().trim().min(2, "Office name is required").max(80),
  name: z.string().trim().max(80).optional(),
  login: z.string().trim().min(1, "Email or username is required"),
  password: z.string().min(8, "Password must be at least 8 characters").max(200),
});

function slugify(name: string) {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "office";
  return `${base}-${randomBytes(4).toString("hex")}`;
}

// Register a brand-new office. The registrant becomes its admin and starts
// with an empty inventory; existing offices' data is never shared.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }
  const { officeName, name, login, password } = parsed.data;
  const loginFields = parseLoginInput(login);
  if (!loginFields.ok) return NextResponse.json({ error: loginFields.error }, { status: 400 });
  if (await loginTaken(login)) {
    return NextResponse.json({ error: "An account with that email or username already exists." }, { status: 409 });
  }
  // Claim legacy rows for the original office first, so a new office can
  // never absorb pre-existing inventory.
  await ensureOriginalOffice();
  const office = await prisma.office.create({
    data: { name: officeName, slug: slugify(officeName) },
  });
  try {
    const user = await prisma.user.create({
      data: {
        email: loginFields.email ?? null,
        username: loginFields.username ?? null,
        name: name || null,
        password: await bcrypt.hash(password, 10),
        active: true,
        isAdmin: true,
        officeId: office.id,
      },
      select: { id: true },
    });
    return NextResponse.json({ ok: true, office: { id: office.id, name: office.name }, userId: user.id }, { status: 201 });
  } catch (e) {
    await prisma.office.delete({ where: { id: office.id } }).catch(() => undefined);
    throw e;
  }
}
