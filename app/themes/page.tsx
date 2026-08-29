import Link from "next/link";
import { getSession } from "@/lib/auth";
import { ParentFooter, ParentNav } from "@/components/parent-shell";
import { THEMES } from "@/lib/themes";

const demos: Record<string, string> = {
  atlas: "/a/rungin",
  harbor: "/a/schengen",
  nomad: "/a/ridge",
};

export default async function ThemesPage() {
  const user = await getSession();
  return (
    <div className="min-h-screen bg-sand">
      <ParentNav user={user} />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="font-display text-5xl">Three front ends. One booking engine.</h1>
        <p className="mt-4 max-w-2xl text-ink/70">
          The agency picks a theme at signup and can change it later. Seats, trips, and finance stay on
          the same backend. Clients only see the brand they already trust.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {THEMES.map((theme) => (
            <article key={theme.id} className="rounded-3xl border border-ink/10 bg-white p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-rust">{theme.mood}</p>
              <h2 className="mt-3 font-display text-4xl">{theme.name}</h2>
              <p className="mt-3 text-ink/70">{theme.pitch}</p>
              <Link href={demos[theme.id]} className="mt-6 inline-block text-sm underline">
                Open a live {theme.name} desk
              </Link>
            </article>
          ))}
        </div>
      </main>
      <ParentFooter />
    </div>
  );
}
