"use server";
import { CartItem } from "@/types";
import { cookies } from "next/headers";
import { formatError, convertToPlainObject, round2 } from "@/lib/utils";
import {auth} from "@/auth";
import { prisma} from "@/db/prisma";
import {cartItemSchema, insertCartSchema} from "../validators";
import { revalidatePath } from "next/cache";
import { Prisma } from "../generated/prisma/client";
import { getCatalogPricing, getStorefrontPrices } from "../catalog-pricing";
// Calculate cart prices
const calcPrice = (items: CartItem[]) => {
    const itemsPrice = round2(
        items.reduce((acc,item) => acc + Number (item.price) * item.qty, 0 )
    ),
    shippingPrice = round2(itemsPrice > 100 ? 0 : 10),
    taxPrice = 0, // Stripe computes tax once checkout has a shipping address.
    totalPrice = round2(itemsPrice + shippingPrice + taxPrice);
    return{
        itemsPrice: itemsPrice.toFixed(2),
        shippingPrice: shippingPrice.toFixed(2),
        taxPrice: taxPrice.toFixed(2),
        totalPrice: totalPrice.toFixed(2),
    }
}

const sameCartLine = (left: CartItem, right: Pick<CartItem, 'productId' | 'styleNumber' | 'color'>) =>
    left.productId === right.productId && left.styleNumber === right.styleNumber && left.color === right.color;

export async function addItemToCart(data: CartItem){
    try{
        // Check for cart cookies
        const sessionCartId = (await cookies()).get('sessionCartId')?.value;
        if(!sessionCartId){
            throw new Error('Session cart id not found in cookies');
        }
        // Get session and user ID
        const session = await auth();
        const userId = session?.user?.id ? (session.user.id as string ) : undefined;

        // Get Cart
        const cart = await getMyCart();
        // parse and validate item
        const item=cartItemSchema.parse(data);

        // Find product in database
        const product = await prisma.product.findFirst({
            where: {id: item.productId, adHidden: false}
        })
        if (!product) throw new Error('Product not found');
        item.price = getStorefrontPrices(product, await getCatalogPricing()).unitPrice;
        if (Number(item.price) < Number(product.originalPrice)) {
            throw new Error(`Does not cover supplier cost. Original price: $${Number(product.originalPrice).toFixed(2)}`);
        }
        if (!cart) {
            const newCart = insertCartSchema.parse({userId:userId,
                items: [item],
                sessionCartId: sessionCartId,
                ...calcPrice([item])
            });
            // Add to database
            console.log('Creating new cart', newCart);
            await prisma.cart.create({
                data: newCart
            });
            // Revalidate product page
            revalidatePath(`/product/${product.slug}`);
            return {
        success:true,
        message:`${product.name} added to cart successfully`,
        };
    }  else {
        // CHeck to see if product already exists in cart
        const existItem = (cart.items as CartItem[]).find((x) => sameCartLine(x, item));
        if (existItem){
            // Check stock
            if(product.stock < existItem.qty + 1){
                throw new Error('Not enough stock');
            }
            // Increase the quantity
            (cart.items as CartItem[]).find((x) => sameCartLine(x, item))!.qty = existItem.qty + 1;
            (cart.items as CartItem[]).find((x) => sameCartLine(x, item))!.price = item.price;
        }else {
            // If item does not exist in cart
            // CHeck stock
            if(product.stock < 1) throw new Error('Not enough stock');
            // Add item to cart.items
            cart.items.push(item);
        }
        // Save to database
        await prisma.cart.update({
            where: {id: cart.id},
            data: {
                items: cart.items as Prisma.CartUpdateitemsInput[],
                ...calcPrice(cart.items as CartItem[])
            }
        });
        revalidatePath(`/product/${product.slug}`);
        return {
            success:true,
            message:`${product.name} ${existItem ? 'updated in ' : 'added to '} cart}`,
        };
    }
}catch(error){
        return{
            success:false,
            message: formatError(error)
        }
    }

    
}

export async function getMyCart(){
    // Check for cart cookies
        const sessionCartId = (await cookies()).get('sessionCartId')?.value;
        // Get session and user ID
        const session = await auth();
        const userId = session?.user?.id ? (session.user.id as string ) : undefined;
        const where = userId
            ? { userId }
            : sessionCartId
                ? { sessionCartId }
                : undefined;

        // A cookie set by the proxy is only available on the next request.
        if (!where) return undefined;
        // Get user cart from database
        const cart = await prisma.cart.findFirst({
            where,
        });

        if (!cart) return undefined;
        const cartItems = cart.items as CartItem[];
        const [useBrandPrice, products] = cartItems.length > 0
            ? await Promise.all([getCatalogPricing(), prisma.product.findMany({
                where: { id: { in: cartItems.map((item) => item.productId) } },
                select: { id: true, price: true, salePrice: true, brandPrice: true },
            })])
            : [false, []] as const;
        const currentPrices = new Map(
            products.map((product) => [product.id, getStorefrontPrices(product, useBrandPrice).unitPrice])
        );
        const repricedItems = cartItems.map((item) => ({
            ...item,
            price: currentPrices.get(item.productId) ?? item.price,
        }));
        const currentTotals = calcPrice(repricedItems);
        // Convert decimals and return 
        return convertToPlainObject({
            ...cart,
            items: repricedItems,
            ...currentTotals,
        })
}

export async function removeItemFromCart(productId: string, styleNumber?: number, color?: string){
    try{
        // Check for cart cookie
        const sessionCartId = (await cookies()).get('sessionCartId')?.value;
        if(!sessionCartId) throw new Error('Cart session not found')

        // Get product
        const product  = await prisma.product.findFirst({
            where: {id: productId}
        });
        if(!product) throw new Error('Product not found');

        // Get user cart
        const cart = await getMyCart();
        if(!cart) throw new Error('Cartnot found');

        // Check for item
        const selection = { productId, styleNumber, color };
        const exist = (cart.items as CartItem[]).find((x) => sameCartLine(x, selection));
        if(!exist) throw new Error('Item not found');

        if(exist.qty === 1){
            cart.items = (cart.items as CartItem[]).filter((x) => !sameCartLine(x, selection))
        } else {
            (cart.items as CartItem[]).find((x) => sameCartLine(x, selection))!.qty = exist.qty - 1;
        }

        await prisma.cart.update({
            where: {id: cart.id},
            data: {
                items: cart.items as Prisma.CartUpdateitemsInput[],
                ...calcPrice(cart.items as CartItem[]),
            },
        });
        revalidatePath(`/product/${product.slug}`);
        return {
            success: true,
            message: `${product.name} was removed from cart`,
        };
    }catch(error){
        return {
            success:false,
            message: formatError(error)
        }
    }
}

export async function moveCartItemToWishlist(productId: string, styleNumber?: number, color?: string) {
    try {
        const session = await auth();
        if (!session?.user?.id) throw new Error('Please sign in to move items to your wishlist');
        const cart = await getMyCart();
        if (!cart) throw new Error('Cart not found');
        const selection = { productId, styleNumber, color };
        const item = (cart.items as CartItem[]).find((cartItem) => sameCartLine(cartItem, selection));
        if (!item) throw new Error('Item not found in cart');

        const [user, product] = await Promise.all([
            prisma.user.findUnique({ where: { id: session.user.id }, select: { showWishlist: true } }),
            prisma.product.findUnique({ where: { id: productId }, select: { name: true, slug: true } }),
        ]);
        if (!user?.showWishlist) throw new Error('Turn on favorites in your profile settings first');
        if (!product) throw new Error('Product not found');

        const remainingItems = (cart.items as CartItem[]).filter((cartItem) => !sameCartLine(cartItem, selection));
        await prisma.$transaction([
            prisma.wishlistItem.upsert({
                where: { userId_productId: { userId: session.user.id, productId } },
                create: { userId: session.user.id, productId },
                update: {},
            }),
            prisma.cart.update({
                where: { id: cart.id },
                data: { items: remainingItems as Prisma.CartUpdateitemsInput[], ...calcPrice(remainingItems) },
            }),
        ]);
        revalidatePath('/cart');
        revalidatePath('/user/wishlist');
        revalidatePath(`/product/${product.slug}`);
        return { success: true, message: `${product.name} moved to your wishlist` };
    } catch (error) {
        return { success: false, message: formatError(error) };
    }
}
