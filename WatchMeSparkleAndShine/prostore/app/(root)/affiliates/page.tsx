import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Affiliates' };

export default function AffiliatesPage() {
  return (
    <section className="mx-auto w-full max-w-2xl space-y-4 py-8">
      <h1 className="h1-bold">Affiliates</h1>
      <p>
        Anyone can be featured on our affiliates page. Just{' '}
        <Link href="/contact-us" className="underline">contact us</Link>
        {' '}to ask for permission to be listed.
      </p>
    </section>
  );
}
