import { toCsv } from "@/lib/csv";
import { listSubscriptions } from "@/modules/subscriptions/data";

export async function GET() {
  const records = await listSubscriptions();
  if (records.status === "missing-table") {
    return new Response("The subscriptions table has not been created yet.", { status: 409 });
  }
  const csv = toCsv(
    ["Name", "Category", "Amount (AUD)", "Period", "Notes", "Example", "Added"],
    records.items.map((item) => [
      item.name,
      item.category,
      (item.amount_cents / 100).toFixed(2),
      item.period,
      item.notes,
      item.is_sample ? "Yes" : "No",
      item.created_at,
    ]),
  );
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="subscriptions.csv"',
      "Cache-Control": "private, no-store",
    },
  });
}
