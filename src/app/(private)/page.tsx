import Link from "next/link";
import { requireUser } from "@/lib/supabase";
import { modules } from "@/modules";

export default async function HomePage() {
  await requireUser();
  const headlines = await Promise.all(modules.map((module) => module.headline()));
  return (
    <>
      <h1>Home</h1>
      <ul className="modules">
        {modules.map((module, index) => (
          <li key={module.href} className="card stack">
            <h2>
              <Link href={module.href}>{module.name}</Link>
            </h2>
            <p className="figure">{headlines[index] ?? "Needs setup"}</p>
            <p className="muted">{module.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
