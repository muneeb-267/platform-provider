import Link from "next/link";
import { DEMO_DESKS } from "@/lib/preview";

export function PreviewDock({ currentSlug }: { currentSlug: string }) {
  const current = DEMO_DESKS.find((desk) => desk.slug === currentSlug);
  if (!current) return null;

  return (
    <div className="preview-dock sticky top-0 z-40 border-b border-black/10 bg-[#14110e] text-[#f3eee4]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs md:text-sm">
        <p>
          Previewing <span className="font-semibold">{current.name}</span> · {current.themeName}
        </p>
        <nav className="flex flex-wrap items-center gap-2">
          {DEMO_DESKS.map((desk) => (
            <Link
              key={desk.slug}
              href={`/a/${desk.slug}`}
              className={`rounded-full px-3 py-1 ${
                desk.slug === currentSlug ? "bg-[#f3eee4] text-[#14110e]" : "bg-white/10"
              }`}
            >
              {desk.themeName}
            </Link>
          ))}
          <Link href={`/a/${currentSlug}/admin`} className="rounded-full bg-white/10 px-3 py-1">
            Admin
          </Link>
          <Link href="/preview" className="rounded-full bg-[#c45c26] px-3 py-1 text-white">
            Feature tour
          </Link>
        </nav>
      </div>
    </div>
  );
}
