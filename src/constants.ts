import { generatePeriodSelectOptions } from './functions'
import type { MenuItem } from './types'
import { PageName, ButtonType, IconName } from './types'

export const LOCAL_STORAGE_KEY: string = 'AlmaTracker'

export const MENU_ITEMS: MenuItem[] = [
  {
    page: PageName.timeline,
    icon: IconName.CLOCK,
  },
  {
    page: PageName.activities,
    icon: IconName.LIST_BULLET,
  },
  {
    page: PageName.progress,
    icon: IconName.CHART_BAR,
  },
]

export const BUTTON_TYPES: ButtonType[] = [
  ButtonType.neutral,
  ButtonType.primary,
  ButtonType.danger,
  ButtonType.negative,
  ButtonType.success,
]

export const MILLISECONDS_IN_SECOND = 1000
export const HOURS_PER_DAY = 24
export const MIDNIGHT_HOUR = 0
export const SECONDS_IN_MINUTE = 60
export const MINUTES_IN_HOUR = 60
export const SECONDS_IN_HOUR = MINUTES_IN_HOUR * SECONDS_IN_MINUTE
export const SECONDS_IN_DAY = SECONDS_IN_HOUR * HOURS_PER_DAY

export const PERIOD_SELECT_OPTIONS = generatePeriodSelectOptions()

export const LOW_PERCENT = 33
export const MEDIUM_PERCENT = 66
export const HUNDRED_PERCENT = 100
