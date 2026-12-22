"use client";

import { useActionState } from "react";
import { Field } from "@/components/field";
import { SubmitButton } from "@/components/submit-button";
import { signIn, type LoginState } from "./actions";

export function LoginForm() {
  const [state, action] = useActionState<LoginState, FormData>(signIn, { email: "" });
  return (
    <form action={action} className="card stack">
      <Field label="Email" name="email">
        {(props) => (
          <input {...props} type="email" autoComplete="username" defaultValue={state.email} required />
        )}
      </Field>
      <Field label="Password" name="password">
        {(props) => <input {...props} type="password" autoComplete="current-password" required />}
      </Field>
      <p role="alert" className="error">
        {state.problem}
      </p>
      <SubmitButton>Sign in</SubmitButton>
    </form>
  );
}
