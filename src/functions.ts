import {
  HUNDRED_PERCENT,
  LOW_PERCENT,
  MEDIUM_PERCENT,
  MILLISECONDS_IN_SECOND,
  MINUTES_IN_HOUR,
  SECONDS_IN_MINUTE,
} from './constants.js'

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2)
}

interface PeriodSelectOption {
  value: number
  label: string
}

export function generatePeriodSelectOptions(): PeriodSelectOption[] {
  const periodInMinutes = [
    15, 30, 45, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360, 390, 420, 450, 480,
  ]

  return periodInMinutes.map((period): PeriodSelectOption => ({
    value: period * SECONDS_IN_MINUTE,
    label: generatePeriodSelectOptionsLabel(period),
  }))
}

enum ProgressColorClass {
  RED = 'bg-red-500',
  YELLOW = 'bg-yellow-500',
  BLUE = 'bg-blue-500',
  GREEN = 'bg-green-500',
}

export function getProgressColorClasses(progress: number): ProgressColorClass {
  if (progress < LOW_PERCENT) return ProgressColorClass.RED
  if (progress < MEDIUM_PERCENT) return ProgressColorClass.YELLOW
  if (progress < HUNDRED_PERCENT) return ProgressColorClass.BLUE

  return ProgressColorClass.GREEN
}

export function formatSeconds(seconds: number): string {
  const date = new Date()

  date.setTime(Math.abs(seconds) * MILLISECONDS_IN_SECOND)

  const utc = date.toUTCString()

  return utc.substring(utc.indexOf(':') - 2, utc.indexOf(':') + 6)
}

export function formatSecondsWithSign(seconds: number): string {
  return `${seconds > 0 ? '+' : '-'}${formatSeconds(seconds)}`
}

function generatePeriodSelectOptionsLabel(period: number): string {
  const hours = Math.floor(period / MINUTES_IN_HOUR)
    .toString()
    .padStart(2, '0')
  const minutes = (period % MINUTES_IN_HOUR).toString().padStart(2, '0')

  return `${hours}:${minutes}`
}
