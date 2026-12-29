export const HOLIDAY_BANNER_MESSAGE =
  "Holiday hours: We close at 4:00 PM CT on New Year's Eve, Dec 31.";

export const HOLIDAY_BANNER_LAST_DATE = "2026-12-31";
export const HOLIDAY_TIME_ZONE = "America/Chicago";

export function chicagoCalendarDate(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: HOLIDAY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isHolidayBannerActive(now = new Date()): boolean {
  return chicagoCalendarDate(now) <= HOLIDAY_BANNER_LAST_DATE;
}

export function isHolidayAnnouncement(message: string): boolean {
  const normalized = message.toLowerCase();
  return (
    normalized.includes("holiday") &&
    (normalized.includes("new year") ||
      normalized.includes("dec 31") ||
      normalized.includes("december 31") ||
      normalized.includes("nye"))
  );
}
