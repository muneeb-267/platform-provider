import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { AgencyFooter, AgencyHeader } from "@/components/agency-chrome";
import { PreviewDock } from "@/components/preview-dock";
import { isDemoSlug } from "@/lib/preview";
import { normalizeThemeId } from "@/lib/themes";

export default async function AgencyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agency = await prisma.agency.findUnique({ where: { slug } });
  if (!agency) notFound();
  const user = await getSession();
  const canAdmin =
    user?.role === "PLATFORM_ADMIN" || (user?.role === "AGENCY_ADMIN" && user.agencySlug === slug);

  return (
    <div data-theme={normalizeThemeId(agency.theme)} className="agency-shell">
      {isDemoSlug(slug) ? <PreviewDock currentSlug={slug} /> : null}
      <AgencyHeader agency={agency} adminHref={canAdmin ? `/a/${slug}/admin` : null} />
      {children}
      <AgencyFooter agency={agency} />
    </div>
  );
}
