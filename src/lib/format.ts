const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

export const EMPTY_VALUE = '—'

export function formatDateTime(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return EMPTY_VALUE
  return dateTimeFormatter.format(date)
}

export function formatDuration(totalSeconds?: number): string {
  if (totalSeconds === undefined || !Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return EMPTY_VALUE
  }

  const seconds = Math.round(totalSeconds)
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const restSeconds = seconds % 60

  if (hours > 0) return `${hours}h ${minutes}m ${restSeconds}s`
  if (minutes > 0) return `${minutes}m ${restSeconds}s`
  return `${restSeconds}s`
}
