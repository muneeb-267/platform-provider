import Link from "next/link";
import { getSession } from "@/lib/auth";
import { ParentFooter, ParentNav } from "@/components/parent-shell";
import { LoginForm } from "@/components/auth-forms";

export default async function LoginPage() {
  const user = await getSession();
  return (
    <div className="min-h-screen bg-sand">
      <ParentNav user={user} />
      <main className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl">Sign in to a desk.</h1>
          <p className="mt-4 text-ink/70">
            Platform owners land in Tourstack. Agency admins land in their own branded admin.
          </p>
          <ul className="mt-8 space-y-2 text-sm text-ink/70">
            <li>platform@tourstack.test · tourstack-demo</li>
            <li>admin@schengen.test · schengen-demo · Luxe</li>
            <li>admin@ridge.test · nomad-demo · Volt</li>
            <li>admin@rungin.test · rungin-demo · Hearth</li>
            <li>admin@nimbus.test · nimbus-demo · Apex</li>
          </ul>
        </div>
        <div className="rounded-3xl border border-ink/10 bg-white p-8">
          <LoginForm />
          <p className="mt-6 text-sm text-ink/60">
            New agency?{" "}
            <Link href="/signup" className="underline">
              Start a subscription
            </Link>
          </p>
        </div>
      </main>
      <ParentFooter />
    </div>
  );
}
