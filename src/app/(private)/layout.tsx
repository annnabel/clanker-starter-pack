import Link from "next/link";
import type { ReactNode } from "react";
import { signOut } from "@/app/login/actions";
import { SubmitButton } from "@/components/submit-button";
import { requireUser } from "@/lib/supabase";
import { modules } from "@/modules";

export default async function PrivateLayout({ children }: { children: ReactNode }) {
  const { user } = await requireUser();
  return (
    <>
      <header className="site">
        <nav aria-label="Main" className="row">
          <Link href="/" className="brand">
            Command centre
          </Link>
          {modules.map((module) => (
            <Link key={module.href} href={module.href}>
              {module.name}
            </Link>
          ))}
        </nav>
        <form action={signOut} className="row">
          <span className="muted">{user.email}</span>
          <SubmitButton className="quiet">Sign out</SubmitButton>
        </form>
      </header>
      <main className="wide stack">{children}</main>
    </>
  );
}
