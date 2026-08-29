import { destinationTone } from "@/lib/destinations";

export function DestinationField({
  destination,
  className = "",
}: {
  destination: string;
  className?: string;
}) {
  const tone = destinationTone(destination);
  return (
    <div
      className={`dest-field ${className}`}
      style={{
        background: `linear-gradient(145deg, ${tone.from}, ${tone.to})`,
      }}
    >
      <span>{destination}</span>
    </div>
  );
}
