"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase";

export type LoginState = { email: string; problem?: string };

export async function signIn(_previous: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    // Only a refusal means the details are wrong. Anything else is a connection problem.
    const refused = error.status === 400 || error.status === 422;
    return {
      email,
      problem: refused
        ? "That email and password do not match an account."
        : "Sign-in is not available right now. Check that your Supabase project is not paused.",
    };
  }
  redirect("/");
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/login");
}
