'use client';
import type { CartItem, Cart } from "@/types";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { addItemToCart, removeItemFromCart } from "@/lib/actions/cart.actions";
import { Plus, Minus, Loader} from "lucide-react";
import { useTransition } from "react";
import Image from "next/image";
import { useProductVariant } from "./product-variant-context";

const AddToCart = ({ cart, item }: {cart?: Cart, item: CartItem }) => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const variantContext = useProductVariant();
    const selectedItem = variantContext?.selection ? {
        ...item,
        image: variantContext.selection.image,
        styleNumber: variantContext.selection.styleNumber,
        color: variantContext.selection.color,
    } : item;
    const handleAddToCart = async () => {
        startTransition(async () =>{
            const res = await addItemToCart(selectedItem);

        if (!res.success) {
            toast.error(res.message);
            return;
        }

        toast.success(`${selectedItem.name} added to cart successfully`, {
            description: res.message,
            action: {
                label: "Go To Cart",
                onClick: () => router.push("/cart"),
            },
        });
        router.refresh();
        })
        
    };

    // Handle remove from cart
    const handleRemoveFromCart = async () =>{
        startTransition(async () =>{
            const res = await removeItemFromCart(selectedItem.productId, selectedItem.styleNumber, selectedItem.color);
        if (!res.success) {
            toast.error(res.message);
            return;
        }

        toast.success(res.message);
        router.refresh();
        })
        
    }

    // Check if item is in cart
    const existItem = cart && cart.items.find((x) => x.productId === selectedItem.productId && x.styleNumber === selectedItem.styleNumber && x.color === selectedItem.color);
    return <div className="space-y-2">
        {variantContext?.selection && (
            <p className="text-center text-sm font-medium">
                Style: {variantContext.selection.styleNumber}
                {variantContext.selection.color && ` · Color: ${variantContext.selection.color}`}
            </p>
        )}
        {existItem ? (
        <div className="flex items-center justify-center">
            <Button aria-label={isPending ? 'Spinning Animation Pending' : `Minus Quantity ${item.qty}`} type='button' variant='outline' onClick={handleRemoveFromCart}>
                {isPending ? (<Loader className='w-4 h-4 animate-spin' />):
                (<Minus className='h-4 w-4' />)}
            </Button>
            <span className='px-2'>{existItem.qty}</span>
            <Button aria-label={isPending ? 'Spinning Animation Pending' : `Plus Quantity ${item.qty} `} type='button' variant='outline' onClick={handleAddToCart}>
                {isPending ? (<Loader className='w-4 h-4 animate-spin' />):
                (<Plus className='h-4 w-4' />)}
            </Button>
        </div>
    ) : (
    <Button
      aria-label={isPending ? 'Spinning Animation Pending' : 'Add to Cart'}
      variant="ghost"
      className="h-auto w-full bg-transparent p-0 hover:bg-transparent"
      onClick={handleAddToCart}
    > 
    {isPending ? (<Loader className='w-4 h-4 animate-spin' />):
       
     <Image src="/images/addtocart.png" alt="Add to Cart" width={250} height={20} />
     }
     </Button>)}
    </div>;
}
 
export default AddToCart;
