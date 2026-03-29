/**
 * Format a date/ISO string using the store's configured timezone.
 * Falls back to the server's local timezone if the tz string is invalid.
 */
export function formatInTimezone(
  date: string | Date,
  timezone: string,
  options: Intl.DateTimeFormatOptions = {
    year:   "numeric",
    month:  "short",
    day:    "numeric",
    hour:   "2-digit",
    minute: "2-digit",
  },
): string {
  try {
    return new Intl.DateTimeFormat("en-US", { ...options, timeZone: timezone }).format(
      typeof date === "string" ? new Date(date) : date,
    );
  } catch {
    // Invalid timezone string — fall back to toLocaleString
    return new Date(typeof date === "string" ? date : date).toLocaleString("en-US", options);
  }
}

/** Format as date only (no time) */
export function formatDateInTimezone(date: string | Date, timezone: string): string {
  return formatInTimezone(date, timezone, {
    year: "numeric", month: "short", day: "numeric",
  });
}

/** Format USD cents as a currency string */
export function formatUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD",
  }).format(amount);
}
