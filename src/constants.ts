import { generatePeriodSelectOptions } from './functions'
import { ICON_CHART_BAR, ICON_CLOCK, ICON_LIST_BULLET } from './modules/icons'

export const LOCAL_STORAGE_KEY: string = 'AlmaTracker'

type PageName = typeof PAGE_TIMELINE | typeof PAGE_ACTIVITIES | typeof PAGE_PROGRESS

interface MenuItem {
  page: PageName
  icon: any
}

export const PAGE_TIMELINE = 'timeline'
export const PAGE_ACTIVITIES = 'activities'
export const PAGE_PROGRESS = 'progress'

export const MENU_ITEMS: MenuItem[] = [
  {
    page: PAGE_TIMELINE,
    icon: ICON_CLOCK,
  },
  {
    page: PAGE_ACTIVITIES,
    icon: ICON_LIST_BULLET,
  },
  {
    page: PAGE_PROGRESS,
    icon: ICON_CHART_BAR,
  },
]

type ButtonType =
  | typeof BUTTON_TYPE_NEUTRAL
  | typeof BUTTON_TYPE_PRIMARY
  | typeof BUTTON_TYPE_DANGER
  | typeof BUTTON_TYPE_NEGATIVE
  | typeof BUTTON_TYPE_SUCCESS

export const BUTTON_TYPE_NEUTRAL: string = 'neutral'
export const BUTTON_TYPE_PRIMARY: string = 'primary'
export const BUTTON_TYPE_DANGER: string = 'danger'
export const BUTTON_TYPE_NEGATIVE: string = 'negative'
export const BUTTON_TYPE_SUCCESS: string = 'success'

export const BUTTON_TYPES: ButtonType[] = [
  BUTTON_TYPE_NEUTRAL,
  BUTTON_TYPE_PRIMARY,
  BUTTON_TYPE_DANGER,
  BUTTON_TYPE_NEGATIVE,
  BUTTON_TYPE_SUCCESS,
]

export const MILLISECONDS_IN_SECOND = 1000
export const HOURS_PER_DAY = 24
export const MIDNIGHT_HOUR = 0
export const SECONDS_IN_MINUTE = 60
export const MINUTES_IN_HOUR = 60
export const SECONDS_IN_HOUR = MINUTES_IN_HOUR * SECONDS_IN_MINUTE
export const SECONDS_IN_DAY = SECONDS_IN_HOUR * HOURS_PER_DAY

export const PERIOD_SELECT_OPTIONS: any = generatePeriodSelectOptions()

export const LOW_PERCENT = 33
export const MEDIUM_PERCENT = 66
export const HUNDRED_PERCENT = 100
