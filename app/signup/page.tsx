import { getSession } from "@/lib/auth";
import { ParentFooter, ParentNav } from "@/components/parent-shell";
import { SignupForm } from "@/components/auth-forms";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const user = await getSession();
  const { plan } = await searchParams;
  return (
    <div className="min-h-screen bg-sand">
      <ParentNav user={user} />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="font-display text-5xl">Stand up an agency site.</h1>
        <p className="mt-4 text-ink/70">
          This is the onboarding you will sell. Name, theme, monthly plan, then billing.
        </p>
        <div className="mt-10 rounded-3xl border border-ink/10 bg-white p-8">
          <SignupForm defaultPlan={plan} />
        </div>
      </main>
      <ParentFooter />
    </div>
  );
}
