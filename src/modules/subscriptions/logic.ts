// The rules for this module. Nothing here touches the database or the screen,
// which is what makes it easy to test.

export type Period = "monthly" | "yearly";

export type SubscriptionInput = {
  name: string;
  category: string;
  /** Money is stored in whole cents, because decimals such as 0.1 are not exact. */
  amount_cents: number;
  period: Period;
  notes: string;
};

export type Subscription = SubscriptionInput & {
  id: string;
  is_sample: boolean;
  created_at: string;
};

/** What was typed into the form, before checking. */
export type FormValues = Record<"name" | "category" | "amount" | "period" | "notes", string>;
export type FormErrors = Partial<Record<keyof FormValues, string>>;

const MAX_CENTS = 100_000_000;

/** Reads "$1,234.50" as 123450. Returns null if it is not a sensible amount. */
export function parseCents(text: string): number | null {
  const match = /^\$?\s*(\d+|\d{1,3}(?:,\d{3})+)(?:\.(\d{1,2}))?$/.exec(text.trim());
  if (!match) return null;
  const dollars = Number(match[1]!.replaceAll(",", ""));
  const cents = dollars * 100 + Number((match[2] ?? "").padEnd(2, "0"));
  return cents <= MAX_CENTS ? cents : null;
}

export function formatDollars(cents: number): string {
  return new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(cents / 100);
}

export function validate(
  values: FormValues,
): { ok: true; input: SubscriptionInput } | { ok: false; errors: FormErrors } {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const category = values.category.trim();
  const notes = values.notes.trim();
  const { period } = values;
  const amount_cents = parseCents(values.amount);

  if (!name) errors.name = "Enter a name.";
  else if (name.length > 100) errors.name = "Use 100 characters or fewer.";
  if (category.length > 50) errors.category = "Use 50 characters or fewer.";
  if (notes.length > 1000) errors.notes = "Use 1,000 characters or fewer.";
  if (amount_cents === null) errors.amount = "Enter an amount up to $1,000,000, such as 16.99.";
  if (period !== "monthly" && period !== "yearly") errors.period = "Choose monthly or yearly.";

  if (Object.keys(errors).length > 0 || amount_cents === null) return { ok: false, errors };
  return { ok: true, input: { name, category, amount_cents, period: period as Period, notes } };
}

export function yearlyTotalCents(items: Pick<Subscription, "amount_cents" | "period">[]): number {
  return items.reduce(
    (total, item) => total + item.amount_cents * (item.period === "monthly" ? 12 : 1),
    0,
  );
}

/** Keeps the records that contain every word searched for, in any field. */
export function search(items: Subscription[], query: string): Subscription[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const text = `${item.name} ${item.category} ${item.notes}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

/** Made-up records for trying the app out. */
export const samples: SubscriptionInput[] = [
  { name: "Example Streaming", category: "Entertainment", amount_cents: 1699, period: "monthly", notes: "" },
  { name: "Example Gym", category: "Health", amount_cents: 6500, period: "monthly", notes: "Cancel with 30 days' notice" },
  { name: "Example Cloud Storage", category: "Software", amount_cents: 14900, period: "yearly", notes: "" },
];
