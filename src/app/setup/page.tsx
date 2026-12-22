import { redirect } from "next/navigation";
import { supabaseConfig } from "@/lib/config";

export default function SetupPage() {
  if (supabaseConfig) redirect("/");
  return (
    <main className="narrow stack">
      <h1>Your app is online. Next, connect the database.</h1>
      <p>
        The app needs Supabase to store your records and handle sign-in. It cannot find the
        connection details yet.
      </p>
      <ol>
        <li>In Vercel, open this project and connect Supabase to it.</li>
        <li>
          Check that the project&apos;s environment variables include{" "}
          <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>
          , for both Production and Preview.
        </li>
        <li>Redeploy the project. New settings only apply to new deployments.</li>
      </ol>
      <p className="muted">The README in your repository covers the full setup.</p>
    </main>
  );
}
