'use server';

import { z } from 'zod';
import { prisma } from '@/db/prisma';
import { requireAdmin } from '@/lib/auth-guard';
import { destinations, freight, shippingOptions } from '@/lib/cj-shipping';
import { shippingCountries } from '@/lib/shipping-countries';

async function adminSku(productId: string) {
  const session = await requireAdmin();
  const id = session.user.id;
  if (!id || !z.uuid().safeParse(productId).success) return null;
  const admin = await prisma.user.findFirst({
    where: { id, role: 'admin', bannedAt: null },
    select: { id: true },
  });
  if (!admin) return null;
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { supplierSku: true },
  });
  return product?.supplierSku;
}

export async function getShippingOptions(productId: string) {
  const sku = await adminSku(productId);
  if (!sku) return null;
  return shippingOptions(sku);
}

export async function getShippingRates(
  productId: string,
  variantId: string,
  origin: string,
  destination: string,
) {
  const sku = await adminSku(productId);
  if (
    !sku ||
    !shippingCountries.some((country) => country.code === destination)
  )
    return null;
  const variant = (await shippingOptions(sku)).find(
    (item) => item.id === variantId,
  );
  if (!variant?.warehouses.some((area) => area.code === origin)) return null;
  return freight(variant.id, origin, destination);
}

export async function getDestinations(
  productId: string,
  variantId: string,
  origin: string,
  method: string,
) {
  const sku = await adminSku(productId);
  if (!sku || typeof method !== 'string' || !method || method.length > 200)
    return null;
  const variant = (await shippingOptions(sku)).find(
    (item) => item.id === variantId,
  );
  if (!variant?.warehouses.some((area) => area.code === origin)) return null;
  return destinations(variant.sku, origin, method);
}
