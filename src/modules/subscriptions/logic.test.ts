import { describe, expect, test } from "vitest";
import {
  formatDollars,
  parseCents,
  samples,
  search,
  validate,
  yearlyTotalCents,
  type FormValues,
  type Subscription,
} from "./logic";

const typed: FormValues = {
  name: " Gym ",
  category: "Health",
  amount: "65",
  period: "monthly",
  notes: "",
};

function record(overrides: Partial<Subscription>): Subscription {
  return {
    id: "1",
    name: "Gym",
    category: "Health",
    amount_cents: 6500,
    period: "monthly",
    notes: "",
    is_sample: false,
    created_at: "2026-01-01T00:00:00Z",
    ...overrides,
  };
}

describe("reading amounts", () => {
  test.each([
    ["16.99", 1699],
    ["$1,234.50", 123450],
    ["5.5", 550],
    ["0", 0],
    ["1.15", 115],
    ["1000000", 100_000_000],
  ])("%s is %i cents", (text, cents) => expect(parseCents(text)).toBe(cents));

  test.each(["", "abc", "-5", "1.999", "1,23", "1e5", "1000000.01"])("refuses %j", (text) =>
    expect(parseCents(text)).toBeNull(),
  );
});

describe("checking the form", () => {
  test("accepts good input and removes stray spaces", () => {
    expect(validate(typed)).toEqual({
      ok: true,
      input: { name: "Gym", category: "Health", amount_cents: 6500, period: "monthly", notes: "" },
    });
  });

  test("explains each problem", () => {
    const result = validate({ ...typed, name: "  ", amount: "lots", period: "weekly" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors).sort()).toEqual(["amount", "name", "period"]);
  });
});

describe("yearly total", () => {
  test("counts a monthly cost twelve times and a yearly cost once", () => {
    const items = [
      record({ amount_cents: 1000, period: "monthly" }),
      record({ amount_cents: 5000, period: "yearly" }),
    ];
    expect(yearlyTotalCents(items)).toBe(17_000);
  });

  test("is zero with no records", () => expect(yearlyTotalCents([])).toBe(0));

  test("matches the samples added up by hand", () => {
    // 16.99 x 12 = 203.88, 65 x 12 = 780, plus 149
    expect(formatDollars(yearlyTotalCents(samples))).toBe("$1,132.88");
  });
});

describe("search", () => {
  const items = [record({ id: "1" }), record({ id: "2", name: "Cloud", category: "Software" })];

  test("ignores capitals and needs every word to match", () => {
    expect(search(items, "GYM health").map((item) => item.id)).toEqual(["1"]);
    expect(search(items, "gym software")).toEqual([]);
  });

  test("shows everything when the search is blank", () => {
    expect(search(items, "  ")).toHaveLength(2);
  });
});
