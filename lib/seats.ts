export type SeatDraft = {
  label: string;
  row: number;
  col: number;
};

const COL_LETTERS = ["A", "B", "C", "D"];

export function coachSeatPlan(rows = 10): SeatDraft[] {
  const seats: SeatDraft[] = [];
  for (let row = 1; row <= rows; row += 1) {
    COL_LETTERS.forEach((letter, col) => {
      seats.push({ label: `${row}${letter}`, row, col });
    });
  }
  return seats;
}

export function seatColumns() {
  return COL_LETTERS;
}
