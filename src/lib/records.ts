import type { PostgrestError } from "@supabase/supabase-js";

/** Records, or a sign that the module's SQL file has not been run yet. */
export type Records<T> = { status: "ready"; items: T[] } | { status: "missing-table" };

type Page = { data: unknown[] | null; error: PostgrestError | null };

const PAGE_SIZE = 1000;

/**
 * Supabase returns at most 1,000 records per request and does not say when it
 * has left some out. This keeps asking until it has them all, so totals are right.
 */
export async function fetchAll<T>(
  getPage: (from: number, to: number) => PromiseLike<Page>,
): Promise<Records<T>> {
  const items: T[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await getPage(from, from + PAGE_SIZE - 1);
    if (error) {
      if (error.code === "PGRST205" || error.code === "42P01") return { status: "missing-table" };
      throw new Error(`Could not load records: ${error.message}`);
    }
    items.push(...((data ?? []) as T[]));
    if (!data || data.length < PAGE_SIZE) return { status: "ready", items };
  }
}
