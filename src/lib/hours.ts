import {
  HOLIDAY_BANNER_LAST_DATE,
  HOLIDAY_BANNER_MESSAGE,
  chicagoCalendarDate,
} from "@/lib/holiday-banner";
import { STORE_HOURS } from "@/lib/site-config";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

type StoreClock = {
  weekday: (typeof WEEKDAYS)[number];
  minutes: number;
};

export type StoreHoursStatus = {
  open: boolean;
  label: string;
};

function chicagoClock(now: Date): StoreClock {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: STORE_HOURS.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);

  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const weekday = lookup.weekday as StoreClock["weekday"];
  const hour = Number(lookup.hour);
  const minute = Number(lookup.minute);

  return { weekday, minutes: hour * 60 + minute };
}

function parseClockLabel(label: string) {
  const match = label.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hour = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hour += 12;
  return hour * 60 + Number(match[2]);
}

function compactClockLabel(label: string) {
  return label.replace(":00", "").replace(/\s+/g, " ").trim();
}

function isOpenWeekday(weekday: StoreClock["weekday"]) {
  return weekday !== "Sun";
}

function holidayCloseLabel(date: string) {
  if (date !== HOLIDAY_BANNER_LAST_DATE) return null;
  const match = HOLIDAY_BANNER_MESSAGE.match(/close at (\d{1,2}:\d{2}\s*[AP]M)/i);
  return match?.[1]?.replace(/\s+/g, " ") ?? null;
}

export function getStoreHoursStatus(now = new Date()): StoreHoursStatus {
  const opensAt = parseClockLabel(STORE_HOURS.open) ?? 10 * 60;
  const holidayClose = holidayCloseLabel(chicagoCalendarDate(now));
  const closesAt = parseClockLabel(holidayClose ?? STORE_HOURS.close) ?? 18 * 60;
  const openLabel = compactClockLabel(STORE_HOURS.open);
  const closeLabel = compactClockLabel(holidayClose ?? STORE_HOURS.close);
  const { weekday, minutes } = chicagoClock(now);
  const open = isOpenWeekday(weekday) && minutes >= opensAt && minutes < closesAt;

  if (open) {
    return { open: true, label: `Open · closes at ${closeLabel}` };
  }

  if (isOpenWeekday(weekday) && minutes < opensAt) {
    return { open: false, label: `Closed · opens at ${openLabel}` };
  }

  const start = WEEKDAYS.indexOf(weekday);
  for (let offset = 1; offset <= 7; offset += 1) {
    const next = WEEKDAYS[(start + offset) % 7];
    if (isOpenWeekday(next)) {
      return { open: false, label: `Closed · opens at ${openLabel} ${next}` };
    }
  }

  return { open: false, label: `Closed · opens at ${openLabel} Mon` };
}
