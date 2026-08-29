import type { Agency, Trip } from "@prisma/client";
import { normalizeThemeId } from "@/lib/themes";
import { ApexCard, ApexFooter, ApexHeader, ApexHome } from "@/components/themes/apex";
import { HearthCard, HearthFooter, HearthHeader, HearthHome } from "@/components/themes/hearth";
import { LuxeCard, LuxeFooter, LuxeHeader, LuxeHome } from "@/components/themes/luxe";
import { VoltCard, VoltFooter, VoltHeader, VoltHome } from "@/components/themes/volt";

export function AgencyHeader({
  agency,
  adminHref,
}: {
  agency: Agency;
  adminHref?: string | null;
}) {
  const theme = normalizeThemeId(agency.theme);
  if (theme === "volt") return <VoltHeader agency={agency} adminHref={adminHref} />;
  if (theme === "hearth") return <HearthHeader agency={agency} adminHref={adminHref} />;
  if (theme === "apex") return <ApexHeader agency={agency} adminHref={adminHref} />;
  return <LuxeHeader agency={agency} adminHref={adminHref} />;
}

export function AgencyFooter({ agency }: { agency: Agency }) {
  const theme = normalizeThemeId(agency.theme);
  if (theme === "volt") return <VoltFooter agency={agency} />;
  if (theme === "hearth") return <HearthFooter agency={agency} />;
  if (theme === "apex") return <ApexFooter agency={agency} />;
  return <LuxeFooter agency={agency} />;
}

export function TripCard({ agency, trip, index = 0 }: { agency: Agency; trip: Trip; index?: number }) {
  const theme = normalizeThemeId(agency.theme);
  if (theme === "volt") return <VoltCard agency={agency} trip={trip} index={index} />;
  if (theme === "hearth") return <HearthCard agency={agency} trip={trip} />;
  if (theme === "apex") return <ApexCard agency={agency} trip={trip} />;
  return <LuxeCard agency={agency} trip={trip} />;
}

export function AgencyHome({ agency, trips }: { agency: Agency; trips: Trip[] }) {
  const theme = normalizeThemeId(agency.theme);
  if (theme === "volt") return <VoltHome agency={agency} trips={trips} />;
  if (theme === "hearth") return <HearthHome agency={agency} trips={trips} />;
  if (theme === "apex") return <ApexHome agency={agency} trips={trips} />;
  return <LuxeHome agency={agency} trips={trips} />;
}
