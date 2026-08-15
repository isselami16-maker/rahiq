import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { useI18n } from "@/lib/i18n";
import { formatPrice } from "@/lib/currency";
import { loadCompletedOrder, type CompletedOrder } from "@/lib/order-success";

export const Route = createFileRoute("/order-success")({
  head: () => ({
    meta: [
      { title: "Order Confirmed — RAHIQ Parfums | رحيق" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderSuccessPage,
});

/**
 * Self-contained bilingual copy for this page so the shared i18n dictionary
 * stays untouched. Text is selected by the active language.
 */
const COPY = {
  ar: {
    title: "تم استلام طلبك",
    subtitle: "شكرًا لك. سنتواصل معك قريبًا لتأكيد التفاصيل.",
    reference: "رقم الطلب",
    summary: "ملخص الطلب",
    offer: "الباقة",
    quantity: "الكمية",
    unitPrice: "سعر الوحدة",
    delivery: "التوصيل",
    free: "مجاني",
    total: "المجموع",
    home: "العودة إلى الرئيسية",
    offers: "تصفّح العروض",
  },
  en: {
    title: "Your order is confirmed",
    subtitle: "Thank you. We will contact you shortly to confirm the details.",
    reference: "Order Reference",
    summary: "Order Summary",
    offer: "Offer",
    quantity: "Quantity",
    unitPrice: "Unit Price",
    delivery: "Delivery",
    free: "Free",
    total: "Total",
    home: "Back to home",
    offers: "Browse offers",
  },
} as const;

function OrderSuccessPage() {
  const { lang } = useI18n();
  const navigate = useNavigate();
  const [order, setOrder] = useState<CompletedOrder | null>(null);
  const [ready, setReady] = useState(false);

  // Client-only: read the completed-order state. Direct access without a valid
  // completed order redirects home and never fires any tracking.
  useEffect(() => {
    const stored = loadCompletedOrder();
    if (!stored) {
      navigate({ to: "/", replace: true });
      return;
    }
    setOrder(stored);
    setReady(true);
  }, [navigate]);

  const c = COPY[lang];

  if (!ready || !order) {
    return (
      <SiteLayout>
        <div className="mx-auto flex max-w-xl items-center justify-center px-6 pt-24 pb-24">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="mx-auto max-w-xl px-6 pt-16 pb-12 text-center sm:pt-24">
        <span
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 text-primary"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h1 className="mt-7 text-3xl font-bold tracking-[0.1em] text-foreground sm:text-4xl">
          {c.title}
        </h1>
        <span className="mx-auto mt-5 block h-px w-12 bg-primary/60" aria-hidden="true" />
        <p className="mx-auto mt-5 max-w-md text-base font-normal leading-relaxed text-muted-foreground">
          {c.subtitle}
        </p>
      </section>

      <section className="mx-auto max-w-md px-6 pb-6">
        <div className="rounded-xl border border-primary/25 bg-accent px-6 py-4 text-center">
          <p className="text-xs font-normal tracking-[0.14em] text-muted-foreground">
            {c.reference}
          </p>
          <p className="mt-1.5 text-lg font-bold tracking-[0.12em] tabular-nums text-accent-foreground">
            {order.reference}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-md px-6 pb-16">
        <div className="rounded-2xl border border-primary/20 bg-card p-7 shadow-[0_2px_24px_-18px_oklch(0.145_0_0/0.5)] sm:p-8">
          <h2 className="text-center text-base font-bold tracking-[0.14em] text-muted-foreground">
            {c.summary}
          </h2>
          <span className="mx-auto mt-5 block h-px w-10 bg-primary/50" aria-hidden="true" />
          <dl className="mt-6 space-y-4 text-base font-normal">
            <div className="flex items-start justify-between gap-4">
              <dt className="text-muted-foreground">{c.offer}</dt>
              <dd className="text-end text-foreground">{order.offerName}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">{c.quantity}</dt>
              <dd className="tabular-nums text-foreground">{order.quantity}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">{c.unitPrice}</dt>
              <dd className="tabular-nums text-foreground">{formatPrice(order.unitPrice)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">{c.delivery}</dt>
              <dd className="tabular-nums text-foreground">
                {order.deliveryPrice === 0 ? c.free : formatPrice(order.deliveryPrice)}
              </dd>
            </div>
            <div className="h-px bg-border/60" />
            <div className="flex items-center justify-between">
              <dt className="tracking-[0.1em] text-foreground">{c.total}</dt>
              <dd className="text-2xl font-bold tabular-nums text-primary">
                {formatPrice(order.total)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <Link
            to="/offers"
            className="w-full rounded-xl bg-primary px-6 py-4 text-center text-base font-bold tracking-[0.14em] text-primary-foreground transition-all duration-300 hover:opacity-90"
          >
            {c.offers}
          </Link>
          <Link
            to="/"
            className="text-sm font-normal tracking-[0.08em] text-muted-foreground transition-colors hover:text-primary"
          >
            {c.home}
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
