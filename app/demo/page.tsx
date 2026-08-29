import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { ParentFooter, ParentNav } from "@/components/parent-shell";
import { getTheme } from "@/lib/themes";

export default async function DemoPage() {
  const user = await getSession();
  const agencies = await prisma.agency.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="min-h-screen bg-sand">
      <ParentNav user={user} />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="font-display text-5xl">Live agency desks</h1>
        <p className="mt-4 max-w-2xl text-ink/70">
          These four tenants share one database. Each public site is a different template. Booking is
          the same on all of them.
        </p>
        <div className="mt-10 grid gap-5">
          {agencies.map((agency) => {
            const theme = getTheme(agency.theme);
            return (
              <article
                key={agency.id}
                className="rounded-3xl border border-ink/10 bg-white p-6 md:flex md:items-center md:justify-between"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-rust">
                    {theme.name} · {theme.family}
                  </p>
                  <h2 className="mt-1 font-display text-3xl">{agency.name}</h2>
                  <p className="text-ink/60">{agency.tagline}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3 md:mt-0">
                  <Link href={`/a/${agency.slug}`} className="rounded-full bg-ink px-4 py-2 text-sand">
                    Public site
                  </Link>
                  <Link href={`/a/${agency.slug}/admin`} className="rounded-full border border-ink/15 px-4 py-2">
                    Admin
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <aside className="mt-12 rounded-3xl bg-ink p-6 text-sand">
          <h2 className="font-display text-2xl">Demo passwords</h2>
          <ul className="mt-4 space-y-2 text-sm text-sand/80">
            <li>Platform: platform@tourstack.test / tourstack-demo</li>
            <li>Schengen (Luxe): admin@schengen.test / schengen-demo</li>
            <li>Ridge Overland (Volt): admin@ridge.test / nomad-demo</li>
            <li>Rungin Travels (Hearth): admin@rungin.test / rungin-demo</li>
            <li>Nimbus (Apex): admin@nimbus.test / nimbus-demo</li>
          </ul>
        </aside>
      </main>
      <ParentFooter />
    </div>
  );
}
