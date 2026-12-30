export interface DatePickerPreset {
  id: string;
  label: string;
  start: string;
  end: string;
  year: number;
  month: number; // 0-indexed
}

export interface CalendarCell {
  iso: string;
  day: number;
  outside: boolean;
  col: number; // 0 (Mo) .. 6 (Su)
}

export const DP_DEFAULT_TODAY = "2027-01-30";
export const DP_DEFAULT_YEAR = 2027;
export const DP_DEFAULT_MONTH = 0; // January
export const DP_DEFAULT_START = "2027-01-08";
export const DP_DEFAULT_END = "2027-01-14";
export const DP_DEFAULT_PRESET = "last-week";

export const DP_DEFAULT_EVENT_DATES: readonly string[] = [
  "2027-01-01",
  "2027-01-30",
  "2027-02-04",
  "2027-02-14",
];

export const DP_MONTH_NAMES: readonly string[] = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const DP_SHORT_MONTHS: readonly string[] = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const DP_DAY_NAMES: readonly string[] = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export const DP_FULL_WEEKDAYS: readonly string[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const DP_PRESETS: readonly DatePickerPreset[] = [
  { id: "today", label: "Today", start: "2027-01-30", end: "2027-01-30", year: 2027, month: 0 },
  { id: "yesterday", label: "Yesterday", start: "2027-01-29", end: "2027-01-29", year: 2027, month: 0 },
  { id: "this-week", label: "This week", start: "2027-01-25", end: "2027-01-31", year: 2027, month: 0 },
  { id: "last-week", label: "Last week", start: "2027-01-08", end: "2027-01-14", year: 2027, month: 0 },
  { id: "this-month", label: "This month", start: "2027-01-01", end: "2027-01-31", year: 2027, month: 0 },
  { id: "last-month", label: "Last month", start: "2026-12-01", end: "2026-12-31", year: 2026, month: 11 },
  { id: "this-year", label: "This year", start: "2027-01-01", end: "2027-12-31", year: 2027, month: 0 },
  { id: "last-year", label: "Last year", start: "2026-01-01", end: "2026-12-31", year: 2026, month: 0 },
  { id: "all-time", label: "All time", start: "2025-01-01", end: "2027-01-30", year: 2027, month: 0 },
];

export const DP_COMPACT_PRESET_IDS: readonly string[] = ["last-week", "last-month", "last-year"];

export function findPresetById(id: string): DatePickerPreset | undefined {
  return DP_PRESETS.find((preset) => preset.id === id);
}

export function toIsoDate(year: number, monthIndex: number, day: number): string {
  const normalized = new Date(year, monthIndex, day);
  const y = normalized.getFullYear();
  const m = String(normalized.getMonth() + 1).padStart(2, "0");
  const d = String(normalized.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseIsoDate(iso: string): { year: number; month: number; day: number } | null {
  if (!iso) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) return null;
  return { year, month, day };
}

export function formatIsoDate(iso: string): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return "";
  return `${DP_SHORT_MONTHS[parsed.month]} ${parsed.day}, ${parsed.year}`;
}

export function formatIsoAriaLabel(iso: string): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return "";
  const date = new Date(parsed.year, parsed.month, parsed.day);
  const weekday = DP_FULL_WEEKDAYS[date.getDay()];
  const monthName = DP_MONTH_NAMES[parsed.month];
  return `${weekday}, ${monthName} ${parsed.day}, ${parsed.year}`;
}

export function formatRangeLabel(mode: "range" | "single", start: string, end: string): string {
  if (!start) return mode === "single" ? "Select date" : "Select dates";
  if (mode === "single") return formatIsoDate(start);
  const resolvedEnd = end || start;
  if (start === resolvedEnd) return formatIsoDate(start);
  return `${formatIsoDate(start)} – ${formatIsoDate(resolvedEnd)}`;
}

export function addDaysIso(iso: string, deltaDays: number): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return DP_DEFAULT_TODAY;
  return toIsoDate(parsed.year, parsed.month, parsed.day + deltaDays);
}

export function addMonths(year: number, month: number, delta: number): { year: number; month: number } {
  const d = new Date(year, month + delta, 1);
  return { year: d.getFullYear(), month: d.getMonth() };
}

export function getWeekBoundaryIso(iso: string, boundary: "start" | "end"): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return DP_DEFAULT_TODAY;
  const date = new Date(parsed.year, parsed.month, parsed.day);
  const mondayOffset = (date.getDay() + 6) % 7; // Monday = 0, Sunday = 6
  const delta = boundary === "start" ? -mondayOffset : 6 - mondayOffset;
  return toIsoDate(parsed.year, parsed.month, parsed.day + delta);
}

export function addMonthsClampedIso(iso: string, deltaMonths: number): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return DP_DEFAULT_TODAY;
  const target = new Date(parsed.year, parsed.month + deltaMonths, 1);
  const daysInTarget = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  const clampedDay = Math.min(parsed.day, daysInTarget);
  return toIsoDate(target.getFullYear(), target.getMonth(), clampedDay);
}

/**
 * Always returns 42 cells (6 weeks × 7 days) so calendar height never jumps
 * when navigating between months.
 */
export function buildMonthGridCells(year: number, month: number): CalendarCell[] {
  const firstDay = new Date(year, month, 1);
  const firstWeekday = (firstDay.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const totalCells = 42;

  const cells: CalendarCell[] = [];
  for (let i = 0; i < totalCells; i++) {
    const col = i % 7;
    if (i < firstWeekday) {
      const day = prevMonthDays - firstWeekday + i + 1;
      cells.push({
        iso: toIsoDate(year, month - 1, day),
        day,
        outside: true,
        col,
      });
    } else if (i >= firstWeekday + daysInMonth) {
      const day = i - (firstWeekday + daysInMonth) + 1;
      cells.push({
        iso: toIsoDate(year, month + 1, day),
        day,
        outside: true,
        col,
      });
    } else {
      const day = i - firstWeekday + 1;
      cells.push({
        iso: toIsoDate(year, month, day),
        day,
        outside: false,
        col,
      });
    }
  }
  return cells;
}

export function chunkWeeks(cells: CalendarCell[]): CalendarCell[][] {
  const weeks: CalendarCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}
