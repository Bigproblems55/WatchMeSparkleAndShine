import { cache } from 'react';
import { prisma } from '@/db/prisma';

export const getCatalogPricing = cache(async () => {
  const settings = await prisma.catalogPricing.findUnique({ where: { id: 1 } });
  return settings?.useBrandPrice ?? false;
});

type CatalogProductPrices = {
  price: string;
  brandPrice?: string | null;
  salePrice?: string | null;
};

export function getStorefrontPrices(product: CatalogProductPrices, useBrandPrice: boolean) {
  // The sale editor saves the pre-discount amount in price, independent of brand pricing.
  const { salePrice } = product;
  if (salePrice && Number(salePrice) > 0 && Number(salePrice) < Number(product.price)) {
    return { price: product.price, salePrice, unitPrice: salePrice };
  }
  const price = useBrandPrice ? product.brandPrice ?? product.price : product.price;
  return { price, salePrice: null, unitPrice: price };
}
