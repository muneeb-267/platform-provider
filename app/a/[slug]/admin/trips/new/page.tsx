import { createTripAction } from "@/lib/actions";

export default async function NewTripPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { slug } = await params;
  const { error } = await searchParams;
  return (
    <main className="max-w-xl">
      <h1 className="agency-display text-4xl">New departure</h1>
      {error ? (
        <p className="mt-4 text-sm" style={{ color: "#b42318" }}>
          Check the dates and price, then try again.
        </p>
      ) : null}
      <form action={createTripAction.bind(null, slug)} className="mt-8 grid gap-4">
        <Field name="title" label="Title" />
        <Field name="origin" label="Origin" />
        <Field name="destination" label="Destination" />
        <label className="text-sm">
          Summary
          <textarea name="summary" required rows={3} className="mt-1 w-full rounded-lg border px-3 py-2" style={{ borderColor: "var(--line)", background: "var(--card)" }} />
        </label>
        <Field name="departsAt" label="Departs" type="datetime-local" />
        <Field name="returnsAt" label="Returns" type="datetime-local" />
        <Field name="price" label="Price per seat (USD)" type="number" />
        <Field name="vehicle" label="Vehicle" defaultValue="Coach" />
        <button className="rounded-full px-4 py-3 text-sm" style={{ background: "var(--accent)", color: "var(--accent-ink)" }}>
          Publish trip and build seat map
        </button>
      </form>
    </main>
  );
}

function Field({
  name,
  label,
  type = "text",
  defaultValue,
}: {
  name: string;
  label: string;
  type?: string;
  defaultValue?: string;
}) {
  return (
    <label className="text-sm">
      {label}
      <input
        name={name}
        type={type}
        required={name !== "returnsAt"}
        defaultValue={defaultValue}
        step={type === "number" ? "1" : undefined}
        className="mt-1 w-full rounded-lg border px-3 py-2"
        style={{ borderColor: "var(--line)", background: "var(--card)" }}
      />
    </label>
  );
}
