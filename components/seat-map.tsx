"use client";

import { useMemo, useState } from "react";
import { money } from "@/lib/utils";

export type PublicSeat = {
  id: string;
  label: string;
  row: number;
  col: number;
  status: string;
};

export function SeatMap({
  seats,
  priceCents,
  currency,
}: {
  seats: PublicSeat[];
  priceCents: number;
  currency: string;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const rows = useMemo(() => {
    const map = new Map<number, PublicSeat[]>();
    for (const seat of seats) {
      const row = map.get(seat.row) ?? [];
      row.push(seat);
      map.set(seat.row, row);
    }
    return [...map.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([row, items]) => ({ row, items: items.sort((a, b) => a.col - b.col) }));
  }, [seats]);

  function toggle(seat: PublicSeat) {
    if (seat.status !== "available") return;
    setSelected((current) =>
      current.includes(seat.label)
        ? current.filter((label) => label !== seat.label)
        : [...current, seat.label],
    );
  }

  return (
    <div className="space-y-6">
      <input type="hidden" name="seats" value={selected.join(",")} />
      <div className="rounded-2xl border p-5" style={{ borderColor: "var(--line)", background: "var(--card)" }}>
        <p className="mb-4 text-center text-xs uppercase tracking-[0.2em]" style={{ color: "var(--muted)" }}>
          Driver
        </p>
        <div className="space-y-2">
          {rows.map(({ row, items }) => (
            <div key={row} className="flex items-center justify-center gap-2">
              <span className="w-6 text-xs" style={{ color: "var(--muted)" }}>
                {row}
              </span>
              {items.slice(0, 2).map((seat) => (
                <SeatButton key={seat.id} seat={seat} selected={selected.includes(seat.label)} onToggle={toggle} />
              ))}
              <div className="w-8" />
              {items.slice(2).map((seat) => (
                <SeatButton key={seat.id} seat={seat} selected={selected.includes(seat.label)} onToggle={toggle} />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-4 text-xs" style={{ color: "var(--muted)" }}>
          <span>Open</span>
          <span>Selected</span>
          <span>Taken</span>
        </div>
      </div>
      <p className="text-sm" style={{ color: "var(--muted)" }}>
        {selected.length === 0
          ? "Select seats to continue."
          : `${selected.length} seat${selected.length === 1 ? "" : "s"} · ${money(priceCents * selected.length, currency)}`}
      </p>
    </div>
  );
}

function SeatButton({
  seat,
  selected,
  onToggle,
}: {
  seat: PublicSeat;
  selected: boolean;
  onToggle: (seat: PublicSeat) => void;
}) {
  const taken = seat.status !== "available";
  return (
    <button
      type="button"
      disabled={taken}
      onClick={() => onToggle(seat)}
      className={`seat-btn ${taken ? "seat-booked" : selected ? "seat-selected" : "seat-available"}`}
      aria-pressed={selected}
    >
      {seat.label}
    </button>
  );
}
