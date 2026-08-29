import Link from "next/link";
import { getSession } from "@/lib/auth";
import { ParentFooter, ParentNav } from "@/components/parent-shell";
import { THEMES } from "@/lib/themes";

export default async function ThemesPage() {
  const user = await getSession();
  return (
    <div className="min-h-screen bg-sand">
      <ParentNav user={user} />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="font-display text-5xl">Four front ends. One booking engine.</h1>
        <p className="mt-4 max-w-2xl text-ink/70">
          Agencies pick a template at signup and can change it later. The seat map, guest fields, and
          confirmation stay identical so returning customers are never re-taught the desk.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {THEMES.map((theme) => (
            <article key={theme.id} className="rounded-3xl border border-ink/10 bg-white p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-rust">{theme.family}</p>
              <h2 className="mt-3 font-display text-4xl">{theme.name}</h2>
              <p className="mt-2 text-sm text-ink/50">{theme.mood}</p>
              <p className="mt-3 text-ink/70">{theme.pitch}</p>
              <Link href={`/a/${theme.demoSlug}`} className="mt-6 inline-block text-sm underline">
                Open the live {theme.name} desk
              </Link>
            </article>
          ))}
        </div>
      </main>
      <ParentFooter />
    </div>
  );
}
