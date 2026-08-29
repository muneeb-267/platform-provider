import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { THEMES } from "@/lib/themes";
import { updateThemeAction } from "@/lib/actions";

export default async function AdminThemePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agency = await prisma.agency.findUnique({ where: { slug } });
  if (!agency) notFound();

  return (
    <main>
      <h1 className="agency-display text-4xl">Choose a front end</h1>
      <p className="mt-2 max-w-2xl" style={{ color: "var(--muted)" }}>
        The booking engine does not change. Only the public website skin changes.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {THEMES.map((theme) => (
          <form
            key={theme.id}
            action={updateThemeAction.bind(null, slug, theme.id)}
            className="rounded-2xl border p-5"
            style={{ borderColor: "var(--line)", background: "var(--card)" }}
          >
            <p className="text-xs uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
              {theme.family}
            </p>
            <h2 className="agency-display text-2xl">{theme.name}</h2>
            <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
              {theme.pitch}
            </p>
            <button
              className="mt-5 rounded-full px-4 py-2 text-sm"
              style={{
                background: agency.theme === theme.id ? "var(--accent)" : "transparent",
                color: agency.theme === theme.id ? "var(--accent-ink)" : "var(--fg)",
                border: "1px solid var(--line)",
              }}
            >
              {agency.theme === theme.id ? "Current theme" : `Use ${theme.name}`}
            </button>
          </form>
        ))}
      </div>
    </main>
  );
}
