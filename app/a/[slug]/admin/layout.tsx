import Link from "next/link";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const links = [
    ["Overview", ""],
    ["Trips", "/trips"],
    ["Bookings", "/bookings"],
    ["Finance", "/finance"],
    ["Theme", "/theme"],
    ["Settings", "/settings"],
  ] as const;

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <nav className="mb-8 flex flex-wrap gap-3 text-sm">
        {links.map(([label, href]) => (
          <Link
            key={label}
            href={`/a/${slug}/admin${href}`}
            className="rounded-full border px-3 py-1"
            style={{ borderColor: "var(--line)" }}
          >
            {label}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  );
}
