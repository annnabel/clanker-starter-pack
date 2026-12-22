"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Field } from "@/components/field";
import { SubmitButton } from "@/components/submit-button";
import { saveSubscription, type FormState } from "./actions";
import type { FormValues, Subscription } from "./logic";

const blank: FormValues = { name: "", category: "", amount: "", period: "monthly", notes: "" };

export function SubscriptionForm({ editing }: { editing?: Subscription }) {
  const [state, action] = useActionState<FormState, FormData>(saveSubscription, { saved: 0 });
  const start = editing ? { ...editing, amount: (editing.amount_cents / 100).toFixed(2) } : blank;
  const values = state.values ?? start;
  const errors = state.errors ?? {};

  return (
    <form action={action} className="card stack" noValidate>
      <h2>{editing ? `Edit ${editing.name}` : "Add a subscription"}</h2>
      {editing && <input type="hidden" name="id" value={editing.id} />}
      <div className="grid">
        <Field label="Name" name="name" error={errors.name}>
          {(props) => <input {...props} defaultValue={values.name} maxLength={100} required />}
        </Field>
        <Field label="Amount (AUD)" name="amount" error={errors.amount}>
          {(props) => <input {...props} defaultValue={values.amount} inputMode="decimal" required />}
        </Field>
        <Field label="How often" name="period" error={errors.period}>
          {(props) => (
            // The key makes the menu keep its choice after an error.
            <select {...props} key={values.period} defaultValue={values.period}>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          )}
        </Field>
        <Field label="Category (optional)" name="category" error={errors.category}>
          {(props) => <input {...props} defaultValue={values.category} maxLength={50} />}
        </Field>
      </div>
      <Field label="Notes (optional)" name="notes" error={errors.notes}>
        {(props) => <textarea {...props} defaultValue={values.notes} maxLength={1000} rows={2} />}
      </Field>
      <div className="row">
        <SubmitButton>{editing ? "Save changes" : "Add"}</SubmitButton>
        {editing && <Link href="/subscriptions">Cancel</Link>}
        <p role="status" className={state.problem ? "error" : "muted"}>
          {state.problem ?? (state.saved > 0 && !state.errors ? "Saved." : "")}
        </p>
      </div>
    </form>
  );
}
