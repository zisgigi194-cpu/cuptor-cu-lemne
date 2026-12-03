/*
 * Shop hours, Europe/Bucharest time. Index 0 is Sunday, as in Date.getDay().
 * From the Google listing: Mon–Fri 06–21, Sat 06–20, Sun 06–19.
 */
export const HOURS: ReadonlyArray<readonly [open: number, close: number]> = [
  [6, 19],
  [6, 21],
  [6, 21],
  [6, 21],
  [6, 21],
  [6, 21],
  [6, 20],
];

export const HOURS_ROWS = [
  { days: "Luni – Vineri", time: "06:00 – 21:00", idx: [1, 2, 3, 4, 5] },
  { days: "Sâmbătă", time: "06:00 – 20:00", idx: [6] },
  { days: "Duminică", time: "06:00 – 19:00", idx: [0] },
] as const;

const DAY_NAMES = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"];

/** Day and fractional hour right now in Romania, whatever the visitor's timezone. */
export function localNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Bucharest",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, hour: Number(get("hour")) + Number(get("minute")) / 60 };
}

export type OpenState = { open: boolean; label: string };

const hh = (h: number) => `${String(h).padStart(2, "0")}:00`;

/** "Deschis · până la 21:00" or "Închis · deschidem mâine la 06:00". */
export function openState(now = new Date()): OpenState {
  const { day, hour } = localNow(now);
  const [open, close] = HOURS[day];
  if (hour >= open && hour < close) {
    const left = close - hour;
    return {
      open: true,
      label: left <= 1 ? `Deschis · mai avem ${Math.max(1, Math.round(left * 60))} min` : `Deschis · până la ${hh(close)}`,
    };
  }
  if (hour < open) return { open: false, label: `Închis · deschidem azi la ${hh(open)}` };
  const next = (day + 1) % 7;
  return { open: false, label: `Închis · deschidem mâine (${DAY_NAMES[next]}) la ${hh(HOURS[next][0])}` };
}
