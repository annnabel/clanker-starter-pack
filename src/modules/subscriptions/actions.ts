"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/supabase";
import { samples, validate, type FormErrors, type FormValues } from "./logic";

export type FormState = {
  /** Goes up after each successful save, which clears the form. */
  saved: number;
  values?: FormValues;
  errors?: FormErrors;
  problem?: string;
};

const PATH = "/subscriptions";
const NOT_SAVED = "That was not saved. Check your connection and try again.";

function text(form: FormData, name: string): string {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
}

/** Adds a record, or updates one when the form includes its id. */
export async function saveSubscription(previous: FormState, form: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const values: FormValues = {
    name: text(form, "name"),
    category: text(form, "category"),
    amount: text(form, "amount"),
    period: text(form, "period"),
    notes: text(form, "notes"),
  };
  const result = validate(values);
  if (!result.ok) return { saved: previous.saved, values, errors: result.errors };

  const id = text(form, "id");
  const table = supabase.from("subscriptions");
  const { data, error } = id
    ? await table.update({ ...result.input, is_sample: false }).eq("id", id).select("id")
    : await table.insert(result.input).select("id");

  if (error) {
    console.error("Saving a subscription failed:", error.message);
    return { saved: previous.saved, values, problem: NOT_SAVED };
  }
  if (data.length === 0) {
    return { saved: previous.saved, values, problem: "That record no longer exists." };
  }

  revalidatePath("/", "layout");
  if (id) redirect(PATH);
  return { saved: previous.saved + 1 };
}

export async function deleteSubscription(form: FormData): Promise<void> {
  const { supabase } = await requireUser();
  const { error } = await supabase.from("subscriptions").delete().eq("id", text(form, "id"));
  if (error) throw new Error(`Could not delete: ${error.message}`);
  revalidatePath("/", "layout");
  redirect(PATH);
}

export async function addSamples(): Promise<void> {
  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("subscriptions")
    .insert(samples.map((sample) => ({ ...sample, is_sample: true })));
  if (error) throw new Error(`Could not add samples: ${error.message}`);
  revalidatePath("/", "layout");
}

export async function deleteSamples(): Promise<void> {
  const { supabase } = await requireUser();
  const { error } = await supabase.from("subscriptions").delete().eq("is_sample", true);
  if (error) throw new Error(`Could not delete samples: ${error.message}`);
  revalidatePath("/", "layout");
}
