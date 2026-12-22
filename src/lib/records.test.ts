import type { PostgrestError } from "@supabase/supabase-js";
import { expect, test } from "vitest";
import { fetchAll } from "./records";

test("collects every record when there are more than one request returns", async () => {
  const all = Array.from({ length: 2300 }, (_, i) => i);
  const result = await fetchAll<number>(async (from, to) => ({
    data: all.slice(from, to + 1),
    error: null,
  }));
  expect(result).toEqual({ status: "ready", items: all });
});

test("recognises a missing table, and does not hide other errors", async () => {
  const failWith = (code: string) => async () => ({
    data: null,
    error: { code, message: "nope" } as PostgrestError,
  });
  expect(await fetchAll(failWith("PGRST205"))).toEqual({ status: "missing-table" });
  await expect(fetchAll(failWith("500"))).rejects.toThrow("nope");
});
