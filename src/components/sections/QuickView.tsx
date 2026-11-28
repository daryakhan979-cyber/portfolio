import { getQuickStats } from "@/lib/stats";
import { StatCounter } from "../ui/StatCounter";

/** "Committee Quick View" — headline numbers computed from the data file. */
export function QuickView() {
  const stats = getQuickStats();
  if (!stats.length) return null;

  return (
    <section aria-labelledby="quick-view-heading" className="border-y border-border bg-surface">
      <div className="container-page py-8">
        <h2 id="quick-view-heading" className="sr-only">
          At a glance
        </h2>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center lg:border-r lg:border-border lg:last:border-r-0"
            >
              <dt className="order-2 mt-1 text-xs font-semibold tracking-wide text-muted uppercase">{stat.label}</dt>
              <dd className="order-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
                <StatCounter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              </dd>
              {stat.detail && <dd className="order-3 mt-0.5 text-xs text-muted">{stat.detail}</dd>}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
