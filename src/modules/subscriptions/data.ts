import "server-only";
import { cache } from "react";
import { fetchAll, type Records } from "@/lib/records";
import { requireUser } from "@/lib/supabase";
import type { Subscription } from "./logic";

export const listSubscriptions = cache(async (): Promise<Records<Subscription>> => {
  const { supabase } = await requireUser();
  return fetchAll<Subscription>((from, to) =>
    supabase
      .from("subscriptions")
      .select("id, name, category, amount_cents, period, notes, is_sample, created_at")
      .order("name")
      .order("id")
      .range(from, to),
  );
});
