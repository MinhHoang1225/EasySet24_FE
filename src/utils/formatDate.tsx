export function formatDate(date: Date, format: string = 'DD/MM/YYYY'): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return format.replace('DD', day).replace('MM', month).replace('YYYY', String(year));
}

// utils/date.ts
export const convertExpiryToDate = (expiry: string): string => {
  const [mm, yy] = expiry.split("/").map((s) => s.trim());
  const year = parseInt(yy.length === 2 ? "20" + yy : yy);
  const month = parseInt(mm);
  return `${year}-${String(month).padStart(2, "0")}-01`; // always set day = 01
};

// utils/date.ts
export const getDatesInRange = (start: Date, end: Date): Date[] => {
  const dates: Date[] = [];
  const current = new Date(start);
  while (current <= end) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }
  return dates;
};

export const flattenDateRanges = (
  ranges: { from: string; to: string }[]
): Date[] => {
  return ranges.flatMap(({ from, to }) =>
    getDatesInRange(new Date(from), new Date(to))
  );
};
