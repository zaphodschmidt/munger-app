/** Today's date as a local YYYY-MM-DD string (not UTC). */
export function todayISO(): string {
  const d = new Date()
  const offsetMs = d.getTimezoneOffset() * 60_000
  return new Date(d.getTime() - offsetMs).toISOString().slice(0, 10)
}

/** Human-friendly timestamp, e.g. "Jun 14, 3:42 PM". */
export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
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
