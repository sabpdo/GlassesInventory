import { prisma } from "@/lib/prisma";

export const ORIGINAL_OFFICE_SLUG = "original-office";

/**
 * All pre-multi-office rows have officeId = null. They belong to the
 * original office. This idempotently creates that office and claims every
 * null row for it. Rows created by a registered office always carry that
 * office's id, so they are never touched here.
 */
export async function ensureOriginalOffice() {
  const office = await prisma.office.upsert({
    where: { slug: ORIGINAL_OFFICE_SLUG },
    update: {},
    create: { name: "Main Office", slug: ORIGINAL_OFFICE_SLUG, isOriginal: true },
  });
  await Promise.all([
    prisma.user.updateMany({ where: { officeId: null }, data: { officeId: office.id } }),
    prisma.frame.updateMany({ where: { officeId: null }, data: { officeId: office.id } }),
    prisma.item.updateMany({ where: { officeId: null }, data: { officeId: office.id } }),
    prisma.pairingSession.updateMany({ where: { officeId: null }, data: { officeId: office.id } }),
    prisma.inventoryEvent.updateMany({ where: { officeId: null }, data: { officeId: office.id } }),
  ]);
  return office;
}

/** Office for a signed-in user; legacy users land in the original office. */
export async function officeForUser(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { officeId: true, office: { select: { id: true, name: true } } },
  });
  if (user?.office) return user.office;
  const office = await ensureOriginalOffice();
  return { id: office.id, name: office.name };
}
