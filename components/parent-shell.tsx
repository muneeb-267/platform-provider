import Link from "next/link";
import { logoutAction } from "@/lib/actions";
import type { SessionUser } from "@/lib/auth";

export function ParentNav({ user }: { user: SessionUser | null }) {
  return (
    <header className="border-b border-ink/10 bg-sand/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl tracking-tight">
          Tourstack
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/themes" className="hover:text-rust">
            Themes
          </Link>
          <Link href="/pricing" className="hover:text-rust">
            Pricing
          </Link>
          <Link href="/preview" className="hover:text-rust">
            Live preview
          </Link>
          {user ? (
            <>
              <Link
                href={user.role === "PLATFORM_ADMIN" ? "/platform" : `/a/${user.agencySlug}/admin`}
                className="hover:text-rust"
              >
                Desk
              </Link>
              <form action={logoutAction}>
                <button className="hover:text-rust">Sign out</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-rust">
                Sign in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-ink px-4 py-2 text-sand hover:bg-rust"
              >
                Start an agency
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function ParentFooter() {
  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-10 text-sm text-ink/60 md:flex-row md:justify-between">
        <p>Tourstack is the parent platform. Agencies keep their own brand.</p>
        <p>Monthly subscription. One backend. Four front ends.</p>
      </div>
    </footer>
  );
}
