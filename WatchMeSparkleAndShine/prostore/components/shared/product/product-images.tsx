'use client'
import { useState } from "react";
import Image from "next/image"
import { cn} from "@/lib/utils"
import { useProductVariant } from "./product-variant-context";


const ProductImages = ({images, frame}:{ images: string[]; frame?: string | null }) => {
    const [current, setCurrent] = useState(0);
    const variantContext = useProductVariant();
    const availableImages = images.filter(Boolean);

    if (availableImages.length === 0) return null;

    const framePath = frame === 'frameAD1' ? '/images/frameAD1.svg' : frame === 'framead2' ? '/images/framead2.svg' : null;
    return <div className="space-y-4">
        <div className="relative">
        <Image src={availableImages[current] ?? availableImages[0]} alt={`Product image ${current + 1}`} width={1000}
        height={1000} className={`min-h-[300px] w-full object-contain object-center ${framePath ? 'p-[12%]' : ''}`} />
        {framePath && <Image src={framePath} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="pointer-events-none object-fill" aria-hidden="true" />}
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Product images">
            {availableImages.map((image,index) => (
                <button key={`${image}-${index}`} type="button" onClick={() => { setCurrent(index); variantContext?.selectImage(image, index); }}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={current === index}
                className={cn('overflow-hidden rounded-sm border-2 hover:border-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500',
                     current === index ? 'border-orange-500' : 'border-transparent'
                )}
                >
                    <Image src={image} alt={`Product thumbnail ${index + 1}`} width={100} height={100}
                        className="h-24 w-24 object-contain" />
                </button>
            ))}
        </div>
    </div>
}
 
export default ProductImages;
