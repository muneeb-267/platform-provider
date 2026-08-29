import Link from "next/link";
import { logoutAction } from "@/lib/actions";

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-sand text-ink">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/platform" className="font-display text-2xl">
            Tourstack · Parent
          </Link>
          <nav className="flex items-center gap-5 text-sm">
            <Link href="/">Marketing site</Link>
            <Link href="/platform">Agencies</Link>
            <form action={logoutAction}>
              <button>Sign out</button>
            </form>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-10">{children}</div>
    </div>
  );
}
