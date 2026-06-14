/** Local YYYY-MM-DD for a given ISO timestamp. */
export function localDayOf(iso: string): string {
  const d = new Date(iso)
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10)
}

/** Today's date as a local YYYY-MM-DD string. */
export function todayISO(): string {
  return localDayOf(new Date().toISOString())
}

/** 24-hour clock time, e.g. "13:10". */
export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
}

/** A day heading from a YYYY-MM-DD, e.g. "Saturday, June 14". */
export function formatDayHeading(ymd: string): string {
  return new Date(ymd + "T00:00:00").toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  })
}

/** Minutes -> compact "1h 30m" / "45m" string. */
export function formatMinutes(minutes: number | null | undefined): string {
  if (minutes == null) return ""
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h && m) return `${h}h ${m}m`
  if (h) return `${h}h`
  return `${m}m`
}
