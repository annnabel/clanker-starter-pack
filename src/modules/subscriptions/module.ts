import type { Module } from "../types";
import { listSubscriptions } from "./data";
import { formatDollars, yearlyTotalCents } from "./logic";

export const subscriptions: Module = {
  href: "/subscriptions",
  name: "Subscriptions",
  description: "What you pay for regularly, and what it adds up to in a year.",
  headline: async () => {
    const records = await listSubscriptions();
    if (records.status === "missing-table") return null;
    return `${formatDollars(yearlyTotalCents(records.items))} a year`;
  },
};
