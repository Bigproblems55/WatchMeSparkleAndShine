import { getStorefrontPrices } from '../lib/catalog-pricing';

jest.mock('../db/prisma', () => ({ prisma: {} }));

const product = { price: '220', brandPrice: '179', salePrice: '179' };

test.each([true, false])('sale keeps the admin markdown with brand pricing %s', (useBrandPrice) => {
  expect(getStorefrontPrices(product, useBrandPrice)).toEqual({
    price: '220', salePrice: '179', unitPrice: '179',
  });
});

test('removing the sale restores brand pricing', () => {
  expect(getStorefrontPrices({ ...product, salePrice: null }, true)).toEqual({
    price: '179', salePrice: null, unitPrice: '179',
  });
});
