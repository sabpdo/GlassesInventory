import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireUser();
  if (!auth.ok) return auth.response;
  const rows = await prisma.frame.findMany({
    where: { officeId: auth.officeId },
    select: { manufacturer: true },
    distinct: ["manufacturer"],
  });

  const seen = new Map<string, string>();
  for (const r of rows) {
    seen.set(r.manufacturer.toLowerCase(), r.manufacturer);
  }

  const merged = Array.from(seen.values()).sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: "base" })
  );

  return NextResponse.json(merged);
}
