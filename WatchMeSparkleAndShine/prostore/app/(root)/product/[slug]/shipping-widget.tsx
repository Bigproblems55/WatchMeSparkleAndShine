'use client';

import { useState, useTransition } from 'react';
import { ChevronDown, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { shippingCountries } from '@/lib/shipping-countries';
import {
  getShippingOptions,
  getShippingRates,
  getDestinations,
} from '@/lib/actions/shipping.actions';
import type { ShippingVariant } from '@/lib/cj-shipping';

type Rates = Awaited<ReturnType<typeof getShippingRates>>;
const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export default function ShippingWidget({
  productId,
  connected,
}: {
  productId: string;
  connected: boolean;
}) {
  const [variants, setVariants] = useState<ShippingVariant[]>();
  const [variantId, setVariantId] = useState('');
  const [warehouse, setWarehouse] = useState('');
  const [country, setCountry] = useState('US');
  const [rates, setRates] = useState<Rates>(null);
  const [coverage, setCoverage] = useState<{
    method: string;
    names: string[];
  }>();
  const [error, setError] = useState('');
  const [pending, startTransition] = useTransition();
  const variant = variants?.find((item) => item.id === variantId);
  const origin =
    variant?.warehouses.find((item) => item.code === warehouse) ??
    variant?.warehouses[0];

  function run(action: () => Promise<void>) {
    setError('');
    startTransition(async () => {
      try {
        await action();
      } catch {
        setError('CJ could not complete this request. Please try again.');
      }
    });
  }

  function reset() {
    setError('');
    setRates(null);
    setCoverage(undefined);
  }

  function load() {
    run(async () => {
      const data = await getShippingOptions(productId);
      if (!data) throw new Error();
      setVariants(data);
      setVariantId(
        (data.find((item) => item.warehouses.length) ?? data[0])?.id ?? '',
      );
    });
  }

  function quote() {
    if (!variant || !origin) return;
    reset();
    run(async () => {
      const data = await getShippingRates(
        productId,
        variant.id,
        origin.code,
        country,
      );
      if (!data) throw new Error();
      setRates(data);
    });
  }

  function showCountries(method: string) {
    if (!variant || !origin) return;
    if (coverage?.method === method) return setCoverage(undefined);
    run(async () => {
      const names = await getDestinations(
        productId,
        variant.id,
        origin.code,
        method,
      );
      if (!names) throw new Error();
      setCoverage({ method, names });
    });
  }

  return (
    <Card className="mt-8 rounded-xl border p-5">
      <details
        className="group"
        onToggle={(event) => {
          if (event.currentTarget.open && connected && !variants && !pending)
            load();
        }}
      >
        <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
          <Truck className="size-5" aria-hidden />
          <span className="text-lg font-semibold">Shipping estimator</span>
          <span className="rounded-full bg-muted px-2 py-1 text-xs">
            Admin only
          </span>
          <ChevronDown
            className="ml-auto size-4 group-open:rotate-180"
            aria-hidden
          />
        </summary>
        <p className="mt-3 text-muted-foreground">
          {connected
            ? 'Live CJ shipping estimates for one item. Availability depends on the destination and product variant.'
            : 'No CJ supplier SKU is linked to this product.'}
        </p>
        {variants && !variants.length && <p>No product variants available.</p>}
        {variant && (
          <fieldset
            disabled={pending}
            className="mt-5 grid min-w-0 gap-4 md:grid-cols-3 [&_select]:mt-2 [&_select]:block [&_select]:h-10 [&_select]:w-full [&_select]:rounded-md [&_select]:border [&_select]:bg-background [&_select]:px-2"
          >
            <label className="min-w-0 font-medium">
              Product specification
              <select
                value={variantId}
                onChange={(event) => {
                  reset();
                  setVariantId(event.target.value);
                  setWarehouse('');
                }}
              >
                {variants?.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                    {!v.warehouses.length ? ' (out of stock)' : ''}
                  </option>
                ))}
              </select>
            </label>
            <label className="min-w-0 font-medium">
              Ship from
              <select
                disabled={!origin}
                value={origin?.code ?? ''}
                onChange={(event) => {
                  reset();
                  setWarehouse(event.target.value);
                }}
              >
                {!origin && <option value="">No stock available</option>}
                {variant.warehouses.map((w) => (
                  <option key={w.code} value={w.code}>
                    {w.name} ({w.code})
                  </option>
                ))}
              </select>
            </label>
            <label className="min-w-0 font-medium">
              Ship to
              <select
                value={country}
                onChange={(event) => {
                  reset();
                  setCountry(event.target.value);
                }}
              >
                {shippingCountries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-3">
              <p className="wrap-anywhere text-muted-foreground">
                {variant.sku}
                {variant.grams ? ' · ' + variant.grams + ' g' : ''}
                {origin &&
                  ' · ' + origin.stock.toLocaleString('en-US') + ' in stock'}
              </p>
              <Button
                type="button"
                disabled={!origin || pending}
                onClick={quote}
              >
                Check rates
              </Button>
            </div>
          </fieldset>
        )}
        <div role="status">
          {pending && <p className="mt-4">Checking with CJ…</p>}
          {error && (
            <p className="mt-4 text-destructive">
              {error}{' '}
              {!variants && (
                <button onClick={load} className="underline">
                  Retry
                </button>
              )}
            </p>
          )}
          {rates?.length === 0 && (
            <p className="mt-4">
              No shipping services returned for this route. Try a different
              country or warehouse.
            </p>
          )}
        </div>
        {!!rates?.length && (
          <div className="mt-5 max-h-96 overflow-auto rounded-lg border">
            <table className="w-full text-left text-sm [&_td]:p-3 [&_th]:p-3">
              <thead className="sticky top-0 bg-muted">
                <tr>
                  <th>Service</th>
                  <th>Estimated transit</th>
                  <th className="text-right">Shipping (USD)</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rates.map((rate, index) => (
                  <tr key={index}>
                    <td>
                      <p className="font-medium">{rate.logisticName}</p>
                      <button
                        type="button"
                        className="text-xs underline"
                        disabled={pending}
                        aria-expanded={coverage?.method === rate.logisticName}
                        onClick={() => showCountries(rate.logisticName)}
                      >
                        Countries served
                      </button>
                      {coverage?.method === rate.logisticName && (
                        <p className="mt-2 text-xs">
                          {coverage.names.join(', ') ||
                            'No destinations reported.'}
                        </p>
                      )}
                    </td>
                    <td>
                      {rate.logisticAging
                        ? rate.logisticAging.replace(
                            /^(\d+(?:\s*-\s*\d+)?)$/,
                            '$1 days',
                          )
                        : 'Not provided'}
                    </td>
                    <td className="text-right font-semibold tabular-nums">
                      {usd.format(rate.logisticPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </details>
    </Card>
  );
}
