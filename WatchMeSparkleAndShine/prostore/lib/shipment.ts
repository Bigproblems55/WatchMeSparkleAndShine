type Shipment = {
  createdAt: Date;
  isPaid: boolean;
  isDelivered: boolean;
  shipmentTracking: string | null;
  shippingExtendedAt: Date | null;
  delayRefundRequestedAt: Date | null;
  delayRefundedAt: Date | null;
};

export function shipmentState(order: Shipment, now = new Date()) {
  // The payment transaction sets createdAt when payment succeeds.
  const deadline = new Date((order.shippingExtendedAt ?? order.createdAt).getTime() + 30 * 86400000);
  const status = !order.isPaid ? 'Payment pending'
    : order.delayRefundedAt ? 'Refunded'
    : order.delayRefundRequestedAt ? 'Canceled · Refund requested'
    : order.isDelivered ? 'Delivered'
    : order.shipmentTracking ? 'Shipped'
    : 'Order complete';
  const overdue = status === 'Order complete' && now >= deadline;
  return { status, deadline, overdue, canExtend: overdue && !order.shippingExtendedAt };
}
