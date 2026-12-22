import type { Metadata } from "next";
import Link from "next/link";
import { MissingTable } from "@/components/missing-table";
import { SubmitButton } from "@/components/submit-button";
import { addSamples, deleteSamples, deleteSubscription } from "@/modules/subscriptions/actions";
import { listSubscriptions } from "@/modules/subscriptions/data";
import { SubscriptionForm } from "@/modules/subscriptions/form";
import { formatDollars, search, yearlyTotalCents } from "@/modules/subscriptions/logic";

export const metadata: Metadata = { title: "Subscriptions" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function SubscriptionsPage({ searchParams }: Props) {
  const records = await listSubscriptions();
  if (records.status === "missing-table") {
    return (
      <>
        <h1>Subscriptions</h1>
        <MissingTable file="supabase/migrations/20261222000000_subscriptions.sql" />
      </>
    );
  }

  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  const editing = records.items.find((item) => item.id === params.edit);
  const shown = search(records.items, query);
  const hasSamples = records.items.some((item) => item.is_sample);

  return (
    <>
      <h1>Subscriptions</h1>
      <SubscriptionForm key={editing?.id ?? "new"} editing={editing} />

      {records.items.length === 0 ? (
        <section className="card stack">
          <h2>Nothing here yet</h2>
          <p>Add your first subscription above, or start with three made-up examples.</p>
          <form action={addSamples}>
            <SubmitButton className="quiet">Add examples</SubmitButton>
          </form>
        </section>
      ) : (
        <section className="stack" aria-label="Your subscriptions">
          <div className="row spread">
            <p>
              <span className="figure">{formatDollars(yearlyTotalCents(shown))}</span> a year
              <span className="muted">
                {query.trim()
                  ? ` for ${shown.length} of ${records.items.length} records`
                  : ` across ${shown.length} ${shown.length === 1 ? "record" : "records"}`}
              </span>
            </p>
            {/* A plain link, because this downloads a file rather than opening a page. */}
            <a href="/subscriptions/export" download>
              Export all to CSV
            </a>
          </div>

          <form className="row" role="search">
            <label htmlFor="q" className="visually-hidden">
              Search subscriptions
            </label>
            <input id="q" name="q" type="search" key={query} defaultValue={query} placeholder="Search" />
            <button className="quiet">Search</button>
            {query && <Link href="/subscriptions">Clear</Link>}
          </form>

          {shown.length === 0 && <p>No subscriptions match that search.</p>}
          <ul className="records">
            {shown.map((item) => (
              <li key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  {item.is_sample && <span className="tag">Example</span>}
                  <p className="muted">{[item.category, item.notes].filter(Boolean).join(" · ")}</p>
                </div>
                <p>
                  {formatDollars(item.amount_cents)} {item.period}
                </p>
                <div className="row">
                  <Link href={`/subscriptions?edit=${item.id}`} aria-label={`Edit ${item.name}`}>
                    Edit
                  </Link>
                  <form action={deleteSubscription}>
                    <input type="hidden" name="id" value={item.id} />
                    <SubmitButton
                      className="link"
                      label={`Delete ${item.name}`}
                      confirm={`Delete ${item.name}? This cannot be undone.`}
                    >
                      Delete
                    </SubmitButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>

          {hasSamples && (
            <form action={deleteSamples}>
              <SubmitButton className="quiet" confirm="Remove all records marked Example?">
                Remove examples
              </SubmitButton>
            </form>
          )}
        </section>
      )}
    </>
  );
}
