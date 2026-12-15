import Shipment from "./shipment";
import CancelOrder from './cancel-order';
import { shipmentState } from '@/lib/shipment';
import { auth } from "@/auth";
import { prisma } from "@/db/prisma";
import { convertToPlainObject } from "@/lib/utils";
import type { Order } from "@/types";
import { notFound } from "next/navigation";
import OrderDetailsTable from "./order-details-table";
import { cookies } from 'next/headers';
import { bitcoinInvoiceSchema } from '@/lib/bitcoin-testnet';
import { isBitcoinTestnetMethod } from '@/lib/bitcoin-testnet-method';
const OrderPage = async ({
    params,
    searchParams,
}: PageProps<"/order/[id]"> & { searchParams: Promise<{ startReturn?: string }> }) => {
    const { id } = await params;
    const { startReturn } = await searchParams;
    const session = await auth();
    const userId = session?.user?.id;

    const guestAccessToken = userId ? null : (await cookies()).get('guestOrderToken')?.value;
    if (!userId && !guestAccessToken) notFound();

    const order = await prisma.order.findFirst({
  where: {
    id,
    ...(session?.user?.role !== "admin" && (userId ? { userId } : { guestAccessToken })),
  },
  include: { items: true, returnRequest: true, feedback: { select: { id: true } } },
});

    if (!order) notFound();
    const automatic = (order.paymentResult as { automaticCancellation?: boolean } | null)?.automaticCancellation;
    if (order.delayRefundRequestedAt && automatic) return (
      <section className="space-y-4 py-8">
        <h1 className="text-2xl font-bold">{shipmentState(order).status}</h1>
        <p>Order {order.id} will not ship.</p>
        {!order.delayRefundedAt && <CancelOrder id={order.id} retry />}
      </section>
    );
    const bitcoinInvoice = isBitcoinTestnetMethod(order.paymentMethod)
        ? bitcoinInvoiceSchema.safeParse(order.paymentResult).data
        : undefined;

    const serializableOrder: Order = convertToPlainObject({
        ...order,
        itemsPrice: order.itemsPrice.toString(),
        shippingPrice: order.shippingPrice.toString(),
        taxPrice: order.taxPrice.toString(),
        totalPrice: order.totalPrice.toString(),
        pointsDiscount: order.pointsDiscount.toString(),
        couponDiscount: order.couponDiscount.toString(),
        accountCreditDiscount: order.accountCreditDiscount.toString(),
        items: order.items.map((item) => ({
            ...item,
            price: item.price.toString(),
        })),
        returnRequest: order.returnRequest
          ? {
              ...order.returnRequest,
              refundSubtotal: order.returnRequest.refundSubtotal.toString(),
              shippingDeduction: order.returnRequest.shippingDeduction.toString(),
            }
          : null,
    });
    return (
        <>
        {order.isPaid && !isBitcoinTestnetMethod(order.paymentMethod) && (
            <Shipment order={order} admin={session?.user?.role === 'admin'} />
        )}
        {!order.isDelivered && !order.shipmentTracking && !order.delayRefundRequestedAt && !isBitcoinTestnetMethod(order.paymentMethod) &&
            <CancelOrder id={order.id} retry={false} />}
        <OrderDetailsTable
            order={serializableOrder}
            paypalClientId={process.env.PAYPAL_CLIENT_ID || "sb"}
            isAdmin={session?.user?.role === "admin" || false}
            startReturn={startReturn === '1'}
            hasFeedback={Boolean(order.feedback)}
            bitcoinInvoice={bitcoinInvoice}
        />
        </>
    );
};

export default OrderPage;
