import type { OpeningHours, Weekday } from "./types";
import { formatClock, isWithin, toMinutes, zonedNow } from "./time";

export const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

export interface OpenStatus {
  isOpen: boolean;
  /** Short sentence such as "Closes at 10:00 PM" or "Opens Monday at 8:00 AM". */
  detail: string;
}

/** Computes whether the store is open right now, in the store's own time zone. */
export function getOpenStatus(hours: OpeningHours, now: Date = new Date()): OpenStatus {
  const { weekday, minutes } = zonedNow(hours.timeZone, now);
  const today = hours.schedule[weekday];

  if (today && isWithin(today, minutes)) {
    return { isOpen: true, detail: `Closes at ${formatClock(today.close)}` };
  }
  if (today && minutes < toMinutes(today.open)) {
    return { isOpen: false, detail: `Opens today at ${formatClock(today.open)}` };
  }
  for (let offset = 1; offset <= 7; offset++) {
    const day = ((weekday + offset) % 7) as Weekday;
    const window = hours.schedule[day];
    if (window) {
      const when = offset === 1 ? "tomorrow" : WEEKDAY_NAMES[day];
      return { isOpen: false, detail: `Opens ${when} at ${formatClock(window.open)}` };
    }
  }
  return { isOpen: false, detail: "Temporarily closed" };
}

/** Rows for a full weekly timetable, Monday first. */
export function weeklyTimetable(hours: OpeningHours) {
  const order: Weekday[] = [1, 2, 3, 4, 5, 6, 0];
  return order.map((day) => {
    const window = hours.schedule[day];
    return {
      day,
      name: WEEKDAY_NAMES[day],
      hours: window ? `${formatClock(window.open)} – ${formatClock(window.close)}` : "Closed",
    };
  });
}

/** True when `now` falls inside a staff shift (days + window) in the given time zone. */
export function isOnShift(
  shift: { days: Weekday[]; window: { open: string; close: string } },
  timeZone: string,
  now: Date = new Date(),
): boolean {
  const { weekday, minutes } = zonedNow(timeZone, now);
  return shift.days.includes(weekday) && isWithin(shift.window, minutes);
}
