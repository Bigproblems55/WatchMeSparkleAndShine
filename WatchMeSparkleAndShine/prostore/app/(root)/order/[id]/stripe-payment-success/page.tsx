import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { updateOrderToPaidStripe } from '@/lib/actions/order.actions';
import FeedbackForm from '../feedback-form';

type SuccessPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ payment_intent?: string | string[] }>;
};

const StripePaymentSuccessPage = async ({
  params,
  searchParams,
}: SuccessPageProps) => {
  const { id } = await params;
  const { payment_intent: paymentIntentParam } = await searchParams;
  const paymentIntentId = Array.isArray(paymentIntentParam)
    ? paymentIntentParam[0]
    : paymentIntentParam;

  if (!paymentIntentId) notFound();

  const result = await updateOrderToPaidStripe(id, paymentIntentId);

//   if (!result.success) redirect(`/order/${id}`);
  
  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      <div className="flex flex-col items-center gap-6">
        <h1 className="h1-bold">Thanks for your order</h1>
        <p>We are processing your order.</p>
        <Button
          nativeButton={false}
          render={<Link href={`/order/${id}`}>View Order</Link>}
        />
      </div>
      {result.success && <FeedbackForm orderId={id} />}
    </div>
  );
};

export default StripePaymentSuccessPage;
