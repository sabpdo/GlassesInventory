import type { PrismaClient } from "@prisma/client";
import { COLOR_SUGGESTIONS } from "@/lib/colors";
import { COMMON_MANUFACTURERS } from "@/lib/manufacturers";
import { normalizeLabel } from "@/lib/normalize-label";

async function distinctManufacturers(prisma: PrismaClient, officeId: string): Promise<string[]> {
  const rows = await prisma.frame.findMany({
    where: { officeId },
    select: { manufacturer: true },
    distinct: ["manufacturer"],
  });
  return rows.map((r) => r.manufacturer);
}

async function distinctColors(prisma: PrismaClient, officeId: string): Promise<string[]> {
  const rows = await prisma.frame.findMany({
    where: { officeId },
    select: { color: true },
    distinct: ["color"],
  });
  return rows.map((r) => r.color);
}

export async function resolveManufacturer(
  prisma: PrismaClient,
  officeId: string,
  raw: string
): Promise<string> {
  const db = await distinctManufacturers(prisma, officeId);
  const known = [...db, ...COMMON_MANUFACTURERS];
  return normalizeLabel(raw, known);
}

export async function resolveColor(
  prisma: PrismaClient,
  officeId: string,
  raw: string
): Promise<string> {
  const db = await distinctColors(prisma, officeId);
  const known = [...db, ...COLOR_SUGGESTIONS];
  return normalizeLabel(raw, known);
}
