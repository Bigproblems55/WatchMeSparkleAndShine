'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

type Variant = { options?: string | null; image?: string | null };
type Selection = { styleNumber: number; color?: string; image: string };
type VariantContextValue = { selection?: Selection; selectImage: (image: string, index: number) => void };

const ProductVariantContext = createContext<VariantContextValue | null>(null);

export function ProductVariantProvider({ images, variants, optionNames, colors, children }: {
  images: string[];
  variants: Variant[];
  optionNames: string[];
  colors: string[];
  children: ReactNode;
}) {
  const colorIndex = optionNames.findIndex((option) => /colou?r/i.test(option));
  const selectionFor = (image: string, index: number): Selection => {
    const variant = variants.find((entry) => entry.image === image);
    const variantColor = variant?.options && colorIndex >= 0 ? variant.options.split('-')[colorIndex]?.trim() : undefined;
    const color = variantColor || (colors.length === images.length ? colors[index] : undefined);
    return { styleNumber: index + 1, color: color || undefined, image };
  };
  const [selection, setSelection] = useState<Selection | undefined>(() => images[0] ? selectionFor(images[0], 0) : undefined);
  const value: VariantContextValue = {
    selection,
    selectImage: (image, index) => setSelection(selectionFor(image, index)),
  };
  return <ProductVariantContext.Provider value={value}>{children}</ProductVariantContext.Provider>;
}

export function useProductVariant() {
  return useContext(ProductVariantContext);
}
