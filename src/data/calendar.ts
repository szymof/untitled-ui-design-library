export type CalendarViewMode = "month" | "week" | "day";
export type CalendarEventTone =
  | "neutral"
  | "brand"
  | "indigo"
  | "sky"
  | "emerald"
  | "pink"
  | "orange";

export interface CalendarGuest {
  name: string;
  avatar: string;
}

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  shortTitle?: string;
  timeLabel: string;
  endTimeLabel?: string;
  startHour: number; // 0..24 (decimal, e.g., 13.5 = 1:30 PM)
  durationHrs: number;
  tone: CalendarEventTone;
  personal?: boolean; // prefixes with "• "
  reminder?: string;
  guests?: string;
  notes?: string;
  zoomUrl?: string;
  isUserCreated?: boolean;
}

export interface CalendarToneStyle {
  card: string;
  time: string;
  dot: string;
  hover: string;
}

export interface TimedEventLayout {
  event: CalendarEvent;
  top: number;
  height: number;
  leftPct: number;
  widthPct: number;
  compact: boolean;
}

export const CALENDAR_TODAY_ISO = "2027-01-08";

export const CALENDAR_MONTH_NAMES = [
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
] as const;

export const CALENDAR_MONTH_SHORT = [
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
] as const;

export const CALENDAR_DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export const CALENDAR_DAY_SHORT = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
] as const;

export const CALENDAR_WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const CALENDAR_WEEKDAYS_MINI = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
export const CALENDAR_HOURS = [
  "9 AM",
  "10 AM",
  "11 AM",
  "12 PM",
  "1 PM",
  "2 PM",
  "3 PM",
  "4 PM",
] as const;

export const CALENDAR_HOUR_HEIGHT = 64;
export const CALENDAR_GRID_START_HOUR = 9;
export const CALENDAR_CURRENT_TIME_TOP = Math.round(
  (14 + 20 / 60 - CALENDAR_GRID_START_HOUR) * CALENDAR_HOUR_HEIGHT
); // 341px

export const CALENDAR_GUEST_AVATARS: CalendarGuest[] = [
  { name: "Olivia Rhye", avatar: "/assets/avatars-users/Image.jpg" },
  { name: "Phoenix Baker", avatar: "/assets/avatars-users/Image-1.jpg" },
  { name: "Lana Steiner", avatar: "/assets/avatars-users/Image-2.jpg" },
  { name: "Demi Wilkinson", avatar: "/assets/avatars-users/Image-3.jpg" },
  { name: "Candice Wu", avatar: "/assets/avatars-users/Image-4.jpg" },
];

export const CALENDAR_TONE_STYLES: Record<CalendarEventTone, CalendarToneStyle> = {
  neutral: {
    card: "bg-neutral-50 border-neutral-200 text-neutral-700",
    time: "text-neutral-500",
    dot: "bg-neutral-400",
    hover: "hover:border-neutral-300 hover:bg-neutral-100/70",
  },
  brand: {
    card: "bg-brand-50 border-brand-200 text-brand-700",
    time: "text-brand-600",
    dot: "bg-brand-500",
    hover: "hover:border-brand-300 hover:bg-brand-100/60",
  },
  indigo: {
    card: "bg-indigo-50 border-indigo-200 text-indigo-700",
    time: "text-indigo-600",
    dot: "bg-indigo-500",
    hover: "hover:border-indigo-300 hover:bg-indigo-100/60",
  },
  sky: {
    card: "bg-sky-50 border-sky-200 text-sky-700",
    time: "text-sky-600",
    dot: "bg-sky-500",
    hover: "hover:border-sky-300 hover:bg-sky-100/60",
  },
  emerald: {
    card: "bg-emerald-50 border-emerald-200 text-emerald-700",
    time: "text-emerald-600",
    dot: "bg-emerald-500",
    hover: "hover:border-emerald-300 hover:bg-emerald-100/60",
  },
  pink: {
    card: "bg-pink-50 border-pink-200 text-pink-700",
    time: "text-pink-600",
    dot: "bg-pink-500",
    hover: "hover:border-pink-300 hover:bg-pink-100/60",
  },
  orange: {
    card: "bg-orange-50 border-orange-200 text-orange-700",
    time: "text-orange-600",
    dot: "bg-orange-500",
    hover: "hover:border-orange-300 hover:bg-orange-100/60",
  },
};

/**
 * Extra hidden event counts per day shown as "X more..." in Month view,
 * matching the reference density while keeping Week/Day grids clean.
 */
export const CALENDAR_OVERFLOW_COUNTS: Record<string, number> = {
  "2026-12-30": 2,
  "2027-01-06": 3,
  "2027-01-08": 2,
  "2027-01-15": 1,
  "2027-01-22": 3,
};

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  // Row 1: Dec 28 – Jan 3
  {
    id: "ev-2026-12-28-standup",
    date: "2026-12-28",
    title: "Monday standup",
    timeLabel: "9:00 AM",
    endTimeLabel: "9:30 AM",
    startHour: 9,
    durationHrs: 0.5,
    tone: "neutral",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "Weekly kickoff sync covering end-of-year priorities and release readiness.",
  },
  {
    id: "ev-2026-12-29-oneonone",
    date: "2026-12-29",
    title: "One-on-one with Eva",
    shortTitle: "One-on-one w...",
    timeLabel: "10:00 AM",
    endTimeLabel: "11:00 AM",
    startHour: 10,
    durationHrs: 1,
    tone: "pink",
    reminder: "10 min before",
    guests: "2 guests · 2 yes",
    notes: "Design check-in covering Q4 retrospective and Q1 goals.",
  },
  {
    id: "ev-2026-12-29-allhands",
    date: "2026-12-29",
    title: "All-hands meeting",
    shortTitle: "All-hands meet...",
    timeLabel: "4:00 PM",
    endTimeLabel: "5:00 PM",
    startHour: 16,
    durationHrs: 1,
    tone: "neutral",
    reminder: "15 min before",
    guests: "28 guests · 24 yes · 4 awaiting",
    notes: "Company-wide wrap-up and highlights from Q4.",
  },
  {
    id: "ev-2026-12-29-dinner",
    date: "2026-12-29",
    title: "Dinner with Claire",
    shortTitle: "Dinner with C...",
    timeLabel: "6:30 PM",
    endTimeLabel: "8:30 PM",
    startHour: 18.5,
    durationHrs: 2,
    tone: "emerald",
    personal: true,
    reminder: "30 min before",
    guests: "2 guests · 2 yes",
    notes: "Catch-up dinner downtown.",
  },
  {
    id: "ev-2026-12-30-eoy",
    date: "2026-12-30",
    title: "EOY meeting",
    timeLabel: "9:00 AM",
    endTimeLabel: "10:00 AM",
    startHour: 9,
    durationHrs: 1,
    tone: "neutral",
    reminder: "10 min before",
    guests: "12 guests · 11 yes · 1 awaiting",
    notes: "End-of-year operations and metrics review.",
  },
  {
    id: "ev-2026-12-30-coffee",
    date: "2026-12-30",
    title: "Coffee with Ali",
    shortTitle: "Coffee with Ali...",
    timeLabel: "11:30 AM",
    endTimeLabel: "12:15 PM",
    startHour: 11.5,
    durationHrs: 0.75,
    tone: "brand",
    reminder: "10 min before",
    guests: "2 guests · 2 yes",
    notes: "Informal coffee chat near the office.",
  },
  {
    id: "ev-2026-12-30-marketing",
    date: "2026-12-30",
    title: "Marketing site review",
    shortTitle: "Marketing site...",
    timeLabel: "2:30 PM",
    endTimeLabel: "3:30 PM",
    startHour: 14.5,
    durationHrs: 1,
    tone: "indigo",
    reminder: "10 min before",
    guests: "5 guests · 5 yes",
    notes: "Final copy and visual review before the January launch.",
  },
  {
    id: "ev-2026-12-31-remote",
    date: "2026-12-31",
    title: "Remote brief",
    timeLabel: "10:30 AM",
    endTimeLabel: "11:00 AM",
    startHour: 10.5,
    durationHrs: 0.5,
    tone: "sky",
    reminder: "10 min before",
    guests: "8 guests · 7 yes · 1 awaiting",
    notes: "Brief sync on holiday coverage and handoffs.",
  },
  {
    id: "ev-2027-01-01-standup",
    date: "2027-01-01",
    title: "Friday standup",
    timeLabel: "9:00 AM",
    endTimeLabel: "9:30 AM",
    startHour: 9,
    durationHrs: 0.5,
    tone: "neutral",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "New Year quick check-in for on-call engineering and design.",
  },
  {
    id: "ev-2027-01-02-house",
    date: "2027-01-02",
    title: "House inspection",
    shortTitle: "House inspe...",
    timeLabel: "10:30 AM",
    endTimeLabel: "11:30 AM",
    startHour: 10.5,
    durationHrs: 1,
    tone: "orange",
    personal: true,
    reminder: "1 hour before",
    guests: "2 guests · 2 yes",
    notes: "Open house walkthrough and checklist review.",
  },

  // Row 2: Jan 4 – Jan 10 (Week 1)
  {
    id: "ev-2027-01-04-standup",
    date: "2027-01-04",
    title: "Monday standup",
    timeLabel: "9:00 AM",
    endTimeLabel: "9:50 AM",
    startHour: 9,
    durationHrs: 0.9,
    tone: "neutral",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "Weekly team sync to align on Q1 sprint deliverables.",
  },
  {
    id: "ev-2027-01-04-content",
    date: "2027-01-04",
    title: "Content planning",
    shortTitle: "Content planni...",
    timeLabel: "11:00 AM",
    endTimeLabel: "12:30 PM",
    startHour: 11,
    durationHrs: 1.5,
    tone: "sky",
    reminder: "10 min before",
    guests: "5 guests · 5 yes",
    notes: "Editorial roadmap and documentation updates for January.",
  },
  {
    id: "ev-2027-01-05-oneonone",
    date: "2027-01-05",
    title: "One-on-one with Eva",
    shortTitle: "One-on-one w...",
    timeLabel: "10:00 AM",
    endTimeLabel: "11:00 AM",
    startHour: 10,
    durationHrs: 1,
    tone: "pink",
    reminder: "10 min before",
    guests: "2 guests · 2 yes",
    notes: "1:1 feedback and career development conversation.",
  },
  {
    id: "ev-2027-01-05-alex",
    date: "2027-01-05",
    title: "Catch up w/ Alex",
    timeLabel: "3:30 PM",
    endTimeLabel: "4:00 PM",
    startHour: 15.5,
    durationHrs: 0.5,
    tone: "brand",
    reminder: "10 min before",
    guests: "2 guests · 2 yes",
    notes: "Quick sync on design token updates and mobile specs.",
  },
  {
    id: "ev-2027-01-06-deepwork",
    date: "2027-01-06",
    title: "Deep work",
    timeLabel: "9:00 AM",
    endTimeLabel: "10:30 AM",
    startHour: 9,
    durationHrs: 1.5,
    tone: "sky",
    reminder: "5 min before",
    guests: "1 guest · 1 yes",
    notes: "Focused block for system architecture and component refactoring.",
  },
  {
    id: "ev-2027-01-06-design",
    date: "2027-01-06",
    title: "Design sync",
    timeLabel: "10:30 AM",
    endTimeLabel: "11:00 AM",
    startHour: 10.5,
    durationHrs: 0.5,
    tone: "indigo",
    reminder: "10 min before",
    guests: "6 guests · 5 yes · 1 awaiting",
    notes: "Reviewing newly refactored calendar and date picker states.",
  },
  {
    id: "ev-2027-01-06-seo",
    date: "2027-01-06",
    title: "SEO planning",
    timeLabel: "1:30 PM",
    endTimeLabel: "2:00 PM",
    startHour: 13.5,
    durationHrs: 0.5,
    tone: "indigo",
    reminder: "10 min before",
    guests: "3 guests · 3 yes",
    notes: "Keyword prioritization for documentation and marketing pages.",
  },
  {
    id: "ev-2027-01-06-meetup",
    date: "2027-01-06",
    title: "Meetup event",
    timeLabel: "3:00 PM",
    endTimeLabel: "4:00 PM",
    startHour: 15,
    durationHrs: 1,
    tone: "orange",
    reminder: "30 min before",
    guests: "14 guests · 12 yes · 2 awaiting",
    notes: "Local design systems community lightning talks.",
  },
  {
    id: "ev-2027-01-07-lunch",
    date: "2027-01-07",
    title: "Lunch with Olivia",
    shortTitle: "Lunch with...",
    timeLabel: "12:00 PM",
    endTimeLabel: "1:15 PM",
    startHour: 12,
    durationHrs: 1.25,
    tone: "emerald",
    personal: true,
    reminder: "15 min before",
    guests: "2 guests · 2 yes",
    notes: "Lunch at the corner bistro near studio.",
  },
  {
    id: "ev-2027-01-08-standup",
    date: "2027-01-08",
    title: "Friday standup",
    timeLabel: "9:00 AM",
    endTimeLabel: "9:30 AM",
    startHour: 9,
    durationHrs: 0.9,
    tone: "neutral",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "Daily engineering and design sync to review priorities for the day.",
  },
  {
    id: "ev-2027-01-08-olivia",
    date: "2027-01-08",
    title: "Olivia x Riley",
    timeLabel: "10:00 AM",
    endTimeLabel: "11:00 AM",
    startHour: 10,
    durationHrs: 1,
    tone: "brand",
    reminder: "10 min before",
    guests: "2 guests · 2 yes",
    notes: "1:1 design review covering Q1 roadmap and component library handoff.",
  },
  {
    id: "ev-2027-01-08-demo",
    date: "2027-01-08",
    title: "Product demo",
    timeLabel: "1:30 PM",
    endTimeLabel: "3:30 PM",
    startHour: 13.5,
    durationHrs: 2,
    tone: "indigo",
    reminder: "10 min before",
    guests: "6 guests · 5 yes · 1 awaiting",
    notes:
      "Sienna is inviting you to a scheduled Zoom meeting. Topic: Product demo for the new dashboard and Q&A session.",
    zoomUrl: "https://us02web.zoom.us/j/86341969512",
  },
  {
    id: "ev-2027-01-09-house",
    date: "2027-01-09",
    title: "House inspection",
    shortTitle: "House inspe...",
    timeLabel: "11:00 AM",
    endTimeLabel: "12:00 PM",
    startHour: 11,
    durationHrs: 1,
    tone: "orange",
    personal: true,
    reminder: "1 hour before",
    guests: "2 guests · 2 yes",
    notes: "Follow-up inspection on Maple Street property.",
  },
  {
    id: "ev-2027-01-10-ava",
    date: "2027-01-10",
    title: "Ava's engagement party",
    shortTitle: "Ava's engagem...",
    timeLabel: "1:00 PM",
    endTimeLabel: "2:30 PM",
    startHour: 13,
    durationHrs: 1.5,
    tone: "brand",
    personal: true,
    reminder: "1 day before",
    guests: "22 guests · 19 yes · 3 awaiting",
    notes: "Afternoon celebration at the conservatory garden.",
  },

  // Row 3: Jan 11 – Jan 17
  {
    id: "ev-2027-01-11-standup",
    date: "2027-01-11",
    title: "Monday standup",
    timeLabel: "9:00 AM",
    endTimeLabel: "9:30 AM",
    startHour: 9,
    durationHrs: 0.5,
    tone: "neutral",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "Start-of-week planning and sprint checkpoints.",
  },
  {
    id: "ev-2027-01-11-lunch",
    date: "2027-01-11",
    title: "Team lunch",
    timeLabel: "12:15 PM",
    endTimeLabel: "1:15 PM",
    startHour: 12.25,
    durationHrs: 1,
    tone: "pink",
    reminder: "15 min before",
    guests: "9 guests · 8 yes · 1 awaiting",
    notes: "Monthly team lunch downtown.",
  },
  {
    id: "ev-2027-01-13-planning",
    date: "2027-01-13",
    title: "Product planning",
    timeLabel: "9:30 AM",
    endTimeLabel: "11:00 AM",
    startHour: 9.5,
    durationHrs: 1.5,
    tone: "sky",
    reminder: "10 min before",
    guests: "7 guests · 7 yes",
    notes: "Prioritizing Q1 roadmap epics and milestones.",
  },
  {
    id: "ev-2027-01-14-amelie",
    date: "2027-01-14",
    title: "Amélie's first day",
    shortTitle: "Amélie's first d...",
    timeLabel: "10:00 AM",
    endTimeLabel: "11:30 AM",
    startHour: 10,
    durationHrs: 1.5,
    tone: "pink",
    reminder: "30 min before",
    guests: "5 guests · 5 yes",
    notes: "Onboarding session and studio welcome tour.",
  },
  {
    id: "ev-2027-01-14-allhands",
    date: "2027-01-14",
    title: "All-hands meeting",
    shortTitle: "All-hands meeti...",
    timeLabel: "4:00 PM",
    endTimeLabel: "5:00 PM",
    startHour: 16,
    durationHrs: 1,
    tone: "neutral",
    reminder: "15 min before",
    guests: "32 guests · 28 yes · 4 awaiting",
    notes: "Monthly product updates and customer wins.",
  },
  {
    id: "ev-2027-01-15-standup",
    date: "2027-01-15",
    title: "Friday standup",
    timeLabel: "9:00 AM",
    endTimeLabel: "9:30 AM",
    startHour: 9,
    durationHrs: 0.5,
    tone: "neutral",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "End-of-week demo readiness check.",
  },
  {
    id: "ev-2027-01-15-coffee",
    date: "2027-01-15",
    title: "Coffee w/ Amélie",
    timeLabel: "9:30 AM",
    endTimeLabel: "10:15 AM",
    startHour: 9.5,
    durationHrs: 0.75,
    tone: "brand",
    reminder: "10 min before",
    guests: "2 guests · 2 yes",
    notes: "First-week check-in and Q&A.",
  },
  {
    id: "ev-2027-01-15-feedback",
    date: "2027-01-15",
    title: "Design feedback",
    shortTitle: "Design feedbac...",
    timeLabel: "2:30 PM",
    endTimeLabel: "3:30 PM",
    startHour: 14.5,
    durationHrs: 1,
    tone: "indigo",
    reminder: "10 min before",
    guests: "6 guests · 6 yes",
    notes: "Critique session covering mobile navigation patterns.",
  },
  {
    id: "ev-2027-01-16-marathon",
    date: "2027-01-16",
    title: "Half marathon",
    shortTitle: "Half maratho...",
    timeLabel: "7:00 AM",
    endTimeLabel: "9:30 AM",
    startHour: 7,
    durationHrs: 2.5,
    tone: "emerald",
    personal: true,
    reminder: "1 day before",
    guests: "1 guest · 1 yes",
    notes: "City waterfront route — packet pickup at 6:15 AM.",
  },

  // Row 4: Jan 18 – Jan 24
  {
    id: "ev-2027-01-18-standup",
    date: "2027-01-18",
    title: "Monday standup",
    timeLabel: "9:00 AM",
    endTimeLabel: "9:30 AM",
    startHour: 9,
    durationHrs: 0.5,
    tone: "neutral",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "Weekly planning and blocker triage.",
  },
  {
    id: "ev-2027-01-18-deepwork",
    date: "2027-01-18",
    title: "Deep work",
    timeLabel: "9:15 AM",
    endTimeLabel: "11:15 AM",
    startHour: 9.5,
    durationHrs: 1.5,
    tone: "sky",
    reminder: "5 min before",
    guests: "1 guest · 1 yes",
    notes: "Uninterrupted block for design system audit fixes.",
  },
  {
    id: "ev-2027-01-19-review",
    date: "2027-01-19",
    title: "Quarterly review",
    timeLabel: "11:30 AM",
    endTimeLabel: "12:30 PM",
    startHour: 11.5,
    durationHrs: 1,
    tone: "orange",
    reminder: "15 min before",
    guests: "8 guests · 7 yes · 1 awaiting",
    notes: "Quarterly business review and KPI alignment.",
  },
  {
    id: "ev-2027-01-19-zahir",
    date: "2027-01-19",
    title: "Lunch with Zahir",
    timeLabel: "1:00 PM",
    endTimeLabel: "2:00 PM",
    startHour: 13,
    durationHrs: 1,
    tone: "brand",
    reminder: "10 min before",
    guests: "2 guests · 2 yes",
    notes: "Catch-up lunch and partnership brainstorming.",
  },
  {
    id: "ev-2027-01-19-dinner",
    date: "2027-01-19",
    title: "Dinner with Claire",
    shortTitle: "Dinner with C...",
    timeLabel: "7:00 PM",
    endTimeLabel: "9:00 PM",
    startHour: 19,
    durationHrs: 2,
    tone: "emerald",
    personal: true,
    reminder: "30 min before",
    guests: "2 guests · 2 yes",
    notes: "Reservation under Olivia at 7:00 PM.",
  },
  {
    id: "ev-2027-01-20-deepwork",
    date: "2027-01-20",
    title: "Deep work",
    timeLabel: "9:00 AM",
    endTimeLabel: "11:00 AM",
    startHour: 9,
    durationHrs: 2,
    tone: "sky",
    reminder: "5 min before",
    guests: "1 guest · 1 yes",
    notes: "Accessibility audit pass and keyboard navigation QA.",
  },
  {
    id: "ev-2027-01-20-design",
    date: "2027-01-20",
    title: "Design sync",
    timeLabel: "2:30 PM",
    endTimeLabel: "3:30 PM",
    startHour: 14.5,
    durationHrs: 1,
    tone: "indigo",
    reminder: "10 min before",
    guests: "6 guests · 6 yes",
    notes: "Weekly design component review.",
  },
  {
    id: "ev-2027-01-21-amelie",
    date: "2027-01-21",
    title: "Amélie coffee",
    timeLabel: "10:00 AM",
    endTimeLabel: "10:45 AM",
    startHour: 10,
    durationHrs: 0.75,
    tone: "pink",
    reminder: "10 min before",
    guests: "2 guests · 2 yes",
    notes: "Second-week check-in.",
  },
  {
    id: "ev-2027-01-22-standup",
    date: "2027-01-22",
    title: "Friday standup",
    timeLabel: "9:00 AM",
    endTimeLabel: "9:30 AM",
    startHour: 9,
    durationHrs: 0.5,
    tone: "neutral",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "Weekly wrap-up and deployment schedule.",
  },
  {
    id: "ev-2027-01-22-accountant",
    date: "2027-01-22",
    title: "Accountant",
    timeLabel: "1:45 PM",
    endTimeLabel: "2:30 PM",
    startHour: 13.75,
    durationHrs: 0.75,
    tone: "orange",
    reminder: "1 hour before",
    guests: "2 guests · 2 yes",
    notes: "Quarterly tax filing and expense review.",
  },
  {
    id: "ev-2027-01-22-marketing",
    date: "2027-01-22",
    title: "Marketing site review",
    shortTitle: "Marketing site...",
    timeLabel: "2:30 PM",
    endTimeLabel: "3:30 PM",
    startHour: 14.5,
    durationHrs: 1,
    tone: "indigo",
    reminder: "10 min before",
    guests: "5 guests · 5 yes",
    notes: "Post-launch analytics and conversion review.",
  },

  // Row 5: Jan 25 – Jan 31
  {
    id: "ev-2027-01-25-standup",
    date: "2027-01-25",
    title: "Monday standup",
    timeLabel: "9:00 AM",
    endTimeLabel: "9:30 AM",
    startHour: 9,
    durationHrs: 0.5,
    tone: "neutral",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "Final January sprint kickoff.",
  },
  {
    id: "ev-2027-01-26-content",
    date: "2027-01-26",
    title: "Content planning",
    shortTitle: "Content planni...",
    timeLabel: "11:00 AM",
    endTimeLabel: "12:00 PM",
    startHour: 11,
    durationHrs: 1,
    tone: "sky",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "February blog schedule and release notes.",
  },
  {
    id: "ev-2027-01-26-lunch",
    date: "2027-01-26",
    title: "Lunch with Ali",
    shortTitle: "Lunch with Ali...",
    timeLabel: "12:45 PM",
    endTimeLabel: "1:45 PM",
    startHour: 12.75,
    durationHrs: 1,
    tone: "brand",
    reminder: "10 min before",
    guests: "2 guests · 2 yes",
    notes: "Midday lunch near the station.",
  },
  {
    id: "ev-2027-01-27-planning",
    date: "2027-01-27",
    title: "Product planning",
    timeLabel: "9:30 AM",
    endTimeLabel: "11:00 AM",
    startHour: 9.5,
    durationHrs: 1.5,
    tone: "sky",
    reminder: "10 min before",
    guests: "7 guests · 6 yes · 1 awaiting",
    notes: "February milestone planning.",
  },
  {
    id: "ev-2027-01-28-allhands",
    date: "2027-01-28",
    title: "All-hands meeting",
    shortTitle: "All-hands meeti...",
    timeLabel: "4:00 PM",
    endTimeLabel: "5:00 PM",
    startHour: 16,
    durationHrs: 1,
    tone: "neutral",
    reminder: "15 min before",
    guests: "32 guests · 30 yes · 2 awaiting",
    notes: "January retrospective and team demos.",
  },
  {
    id: "ev-2027-01-28-dinner",
    date: "2027-01-28",
    title: "Team dinner",
    timeLabel: "5:30 PM",
    endTimeLabel: "7:30 PM",
    startHour: 17.5,
    durationHrs: 2,
    tone: "pink",
    reminder: "30 min before",
    guests: "10 guests · 9 yes · 1 awaiting",
    notes: "Celebrating the v4 release launch.",
  },
  {
    id: "ev-2027-01-29-standup",
    date: "2027-01-29",
    title: "Friday standup",
    timeLabel: "9:00 AM",
    endTimeLabel: "9:30 AM",
    startHour: 9,
    durationHrs: 0.5,
    tone: "neutral",
    reminder: "10 min before",
    guests: "4 guests · 4 yes",
    notes: "End-of-month status sync.",
  },
  {
    id: "ev-2027-01-31-sydney",
    date: "2027-01-31",
    title: "Drive to Sydney",
    timeLabel: "",
    startHour: 10,
    durationHrs: 2,
    tone: "orange",
    personal: true,
    reminder: "1 hour before",
    guests: "2 guests · 2 yes",
    notes: "All-day road trip south along the coast.",
  },
];

// --- Date helpers (UTC-safe local calendar math) ---

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDaysIso(iso: string, delta: number): string {
  const d = parseIsoDate(iso);
  d.setDate(d.getDate() + delta);
  return formatIsoDate(d);
}

export function addMonthsToDate(year: number, monthIndex: number, delta: number): {
  year: number;
  monthIndex: number;
} {
  const d = new Date(year, monthIndex + delta, 1);
  return { year: d.getFullYear(), monthIndex: d.getMonth() };
}

export function addMonthsIso(iso: string, delta: number): string {
  const orig = parseIsoDate(iso);
  const targetDay = orig.getDate();
  const target = new Date(orig.getFullYear(), orig.getMonth() + delta, 1);
  const maxDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(targetDay, maxDay));
  return formatIsoDate(target);
}

export function getStartOfWeekIso(iso: string): string {
  const d = parseIsoDate(iso);
  const jsDay = d.getDay(); // 0=Sun..6=Sat
  const offset = (jsDay + 6) % 7; // Mon=0..Sun=6
  d.setDate(d.getDate() - offset);
  return formatIsoDate(d);
}

export function getIsoWeekNumber(iso: string): number {
  const d = parseIsoDate(iso);
  const target = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  return Math.ceil(((target.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export function formatShortDate(iso: string): string {
  const d = parseIsoDate(iso);
  return `${CALENDAR_MONTH_SHORT[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export function formatLongDate(iso: string): string {
  const d = parseIsoDate(iso);
  return `${CALENDAR_DAY_NAMES[d.getDay()]}, ${CALENDAR_MONTH_NAMES[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export function formatEventDateHeader(iso: string): string {
  const d = parseIsoDate(iso);
  return `${CALENDAR_DAY_NAMES[d.getDay()]}, ${CALENDAR_MONTH_SHORT[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export function formatHourDecimal(hour: number): string {
  const totalMinutes = Math.round(hour * 60);
  const h24 = Math.floor(totalMinutes / 60) % 24;
  const mins = totalMinutes % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mins).padStart(2, "0")} ${suffix}`;
}

export interface MonthCell {
  iso: string;
  day: number;
  outside: boolean;
  isToday: boolean;
}

export function buildMonthGrid(year: number, monthIndex: number, todayIso = CALENDAR_TODAY_ISO): MonthCell[] {
  const firstDay = new Date(year, monthIndex, 1);
  const lastDay = new Date(year, monthIndex + 1, 0);
  const startOffset = (firstDay.getDay() + 6) % 7; // Mon=0..Sun=6
  const totalDays = lastDay.getDate();

  const totalCells = Math.ceil((startOffset + totalDays) / 7) * 7;
  const cells: MonthCell[] = [];

  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - startOffset + 1;
    const cellDate = new Date(year, monthIndex, dayNum);
    const iso = formatIsoDate(cellDate);
    cells.push({
      iso,
      day: cellDate.getDate(),
      outside: cellDate.getMonth() !== monthIndex,
      isToday: iso === todayIso,
    });
  }
  return cells;
}

export function findNextFreeSlot(
  dayEvents: CalendarEvent[],
  durationHrs = 1
): { startHour: number; durationHrs: number } {
  // Ordered candidate start times inside 9 AM – 5 PM window (preferring afternoon free slots first)
  const candidates = [15.5, 16, 11, 12, 12.5, 13, 14, 14.5, 15, 9.5, 10, 10.5, 11.5, 9];
  const overlapsAny = (start: number, dur: number) => {
    const end = start + dur;
    return dayEvents.some((ev) => {
      const evEnd = ev.startHour + ev.durationHrs;
      return start < evEnd && end > ev.startHour;
    });
  };

  for (const start of candidates) {
    if (start + durationHrs <= 17 && !overlapsAny(start, durationHrs)) {
      return { startHour: start, durationHrs };
    }
  }
  for (const start of candidates) {
    if (start + 0.5 <= 17 && !overlapsAny(start, 0.5)) {
      return { startHour: start, durationHrs: 0.5 };
    }
  }
  // If all hours are completely packed, place at 3:00 PM + offset so sweep-line lays them side-by-side cleanly
  const idx = dayEvents.filter((e) => e.isUserCreated).length;
  const fallbackStart = 15.5 - (idx % 4) * 0.5;
  return { startHour: Math.max(9, Math.min(16, fallbackStart)), durationHrs: 0.75 };
}

/**
 * Sweep-line interval layout: guarantees overlapping events in Week and Day grids
 * sit side-by-side in equal-width columns without ever covering each other.
 */
export function computeTimedEventLayout(events: CalendarEvent[]): TimedEventLayout[] {
  const timed = events
    .filter((ev) => ev.startHour < 17 && ev.startHour + ev.durationHrs > CALENDAR_GRID_START_HOUR)
    .slice()
    .sort((a, b) => a.startHour - b.startHour || b.durationHrs - a.durationHrs);

  if (timed.length === 0) return [];

  // Group into overlapping connected clusters
  const clusters: CalendarEvent[][] = [];
  let currentCluster: CalendarEvent[] = [];
  let clusterEnd = -Infinity;

  for (const ev of timed) {
    const evStart = Math.max(CALENDAR_GRID_START_HOUR, ev.startHour);
    const evEnd = Math.min(17, ev.startHour + ev.durationHrs);
    if (currentCluster.length === 0 || evStart < clusterEnd) {
      currentCluster.push(ev);
      clusterEnd = Math.max(clusterEnd, evEnd);
    } else {
      clusters.push(currentCluster);
      currentCluster = [ev];
      clusterEnd = evEnd;
    }
  }
  if (currentCluster.length > 0) clusters.push(currentCluster);

  const result: TimedEventLayout[] = [];

  for (const cluster of clusters) {
    const colEnds: number[] = [];
    const placements: { event: CalendarEvent; col: number }[] = [];

    for (const ev of cluster) {
      const evStart = Math.max(CALENDAR_GRID_START_HOUR, ev.startHour);
      const evEnd = Math.min(17, ev.startHour + ev.durationHrs);
      let placedCol = -1;
      for (let c = 0; c < colEnds.length; c++) {
        if (colEnds[c] <= evStart + 0.001) {
          placedCol = c;
          colEnds[c] = evEnd;
          break;
        }
      }
      if (placedCol === -1) {
        placedCol = colEnds.length;
        colEnds.push(evEnd);
      }
      placements.push({ event: ev, col: placedCol });
    }

    const totalCols = Math.max(1, colEnds.length);
    for (const { event, col } of placements) {
      const clampedStart = Math.max(CALENDAR_GRID_START_HOUR, event.startHour);
      const clampedEnd = Math.min(17, event.startHour + event.durationHrs);
      const visibleDuration = Math.max(0.5, clampedEnd - clampedStart);
      const top = Math.max(0, (clampedStart - CALENDAR_GRID_START_HOUR) * CALENDAR_HOUR_HEIGHT) + 1;
      const height = Math.max(34, visibleDuration * CALENDAR_HOUR_HEIGHT - 2);
      result.push({
        event,
        top,
        height,
        leftPct: (col / totalCols) * 100,
        widthPct: (1 / totalCols) * 100,
        compact: event.durationHrs <= 0.75 || visibleDuration <= 0.75,
      });
    }
  }

  return result;
}
