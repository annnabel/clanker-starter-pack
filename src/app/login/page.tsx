import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { LoginForm } from "./form";

export default async function LoginPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (data.user) redirect("/");
  return (
    <main className="narrow stack">
      <h1>Sign in</h1>
      <p className="muted">
        This is a private app. The owner creates accounts in Supabase; there is no public sign-up.
      </p>
      <LoginForm />
    </main>
  );
}
