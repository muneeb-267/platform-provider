import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-sand px-6 text-center">
      <h1 className="font-display text-5xl">That desk is not on Tourstack.</h1>
      <Link href="/" className="mt-6 rounded-full bg-ink px-5 py-3 text-sand">
        Back to the parent site
      </Link>
    </div>
  );
}
