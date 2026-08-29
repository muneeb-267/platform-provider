"use client";

import { useActionState } from "react";
import { loginAction, signupAction } from "@/lib/actions";
import { PLANS } from "@/lib/plans";
import { THEMES } from "@/lib/themes";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, null);
  return (
    <form action={action} className="space-y-4">
      <label className="block text-sm">
        Email
        <input
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2"
          placeholder="admin@rungin.test"
        />
      </label>
      <label className="block text-sm">
        Password
        <input
          name="password"
          type="password"
          required
          className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2"
        />
      </label>
      {state?.error ? <p className="text-sm text-rust">{state.error}</p> : null}
      <button
        disabled={pending}
        className="w-full rounded-full bg-ink py-3 text-sand disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export function SignupForm({ defaultPlan }: { defaultPlan?: string }) {
  const [state, action, pending] = useActionState(signupAction, null);
  return (
    <form action={action} className="grid gap-4 md:grid-cols-2">
      <label className="block text-sm md:col-span-2">
        Agency name
        <input
          name="agencyName"
          required
          className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2"
          placeholder="Rungin Travels"
        />
      </label>
      <label className="block text-sm">
        Site address
        <input
          name="slug"
          className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2"
          placeholder="rungin"
        />
      </label>
      <label className="block text-sm">
        Admin name
        <input
          name="adminName"
          required
          className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        City
        <input name="city" required className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2" />
      </label>
      <label className="block text-sm">
        Country
        <input name="country" required className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2" />
      </label>
      <label className="block text-sm">
        Work email
        <input
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        Password
        <input
          name="password"
          type="password"
          required
          minLength={8}
          className="mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2"
        />
      </label>
      <fieldset className="md:col-span-2">
        <legend className="mb-2 text-sm">Theme</legend>
        <div className="grid gap-3 md:grid-cols-2">
          {THEMES.map((theme, index) => (
            <label key={theme.id} className="rounded-xl border border-ink/10 bg-white p-3 text-sm">
              <input
                type="radio"
                name="theme"
                value={theme.id}
                defaultChecked={index === 0}
                className="mr-2"
              />
              <span className="font-medium">{theme.name}</span>
              <span className="ml-2 text-ink/40">{theme.family}</span>
              <p className="mt-1 text-ink/60">{theme.pitch}</p>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="md:col-span-2">
        <legend className="mb-2 text-sm">Monthly plan</legend>
        <div className="grid gap-3 md:grid-cols-3">
          {PLANS.map((plan) => (
            <label key={plan.id} className="rounded-xl border border-ink/10 bg-white p-3 text-sm">
              <input
                type="radio"
                name="planId"
                value={plan.id}
                defaultChecked={(defaultPlan ?? "growth") === plan.id}
                className="mr-2"
              />
              <span className="font-medium">{plan.name}</span>
              <p className="mt-1 text-ink/60">${plan.priceCents / 100}/mo</p>
            </label>
          ))}
        </div>
      </fieldset>
      {state?.error ? <p className="text-sm text-rust md:col-span-2">{state.error}</p> : null}
      <button
        disabled={pending}
        className="rounded-full bg-ink py-3 text-sand disabled:opacity-60 md:col-span-2"
      >
        {pending ? "Creating desk…" : "Create the agency desk"}
      </button>
    </form>
  );
}
