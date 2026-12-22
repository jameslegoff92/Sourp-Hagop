// Formats a Sanity `date` ("YYYY-MM-DD") for display, e.g. "15 décembre 2026".
// timeZone UTC: a date-only string parses as UTC midnight, so formatting it
// in the visitor's zone would show the previous day west of Greenwich.
export function formatDate(date, locale) {
  if (!date) return "";
  return new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
