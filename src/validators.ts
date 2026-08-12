import { BUTTON_TYPES, MENU_ITEMS, HOURS_PER_DAY, MIDNIGHT_HOUR } from './constants'
import { ICONS } from './modules/icons'
import type {
  Activity,
  ActivitySelectOption,
  ButtonType,
  MenuItem,
  PageName,
  TimelineItem,
} from './types'

export function isPageValid(page: PageName): boolean {
  return MENU_ITEMS.some((menuItem) => menuItem.page === page)
}

export function isMenuItemValid(menuItem: MenuItem): boolean {
  return MENU_ITEMS.includes(menuItem)
}

export function isButtonTypeValid(type: ButtonType): boolean {
  return BUTTON_TYPES.includes(type)
}

export function isTimeLineItemValid({ hour }: TimelineItem): boolean {
  return isHourValid(hour)
}

export function isActivityItemValid({ id, name, secondsToComplete }: Activity): boolean {
  return [isNotEmptyString(id), isNotEmptyString(name), isNumberOrNull(secondsToComplete)].every(
    Boolean,
  )
}

export function validateSelectOptions(options: ActivitySelectOption[]): boolean {
  return options.every(isSelectOptionValid)
}

function isSelectOptionValid({ value, label }: ActivitySelectOption): boolean {
  return (isNumber(value) || isNotEmptyString(value)) && isNotEmptyString(label)
}

export function isSelectValueValid(value: string): boolean {
  return isNotEmptyString(value) || isNumberOrNull(value)
}

export function isHourValid(value: number): boolean {
  return isNumber(value) && isBetween(value, MIDNIGHT_HOUR, HOURS_PER_DAY - 1)
}

export function isIconValid(icon: any): boolean {
  return Object.hasOwn(ICONS, icon)
}

export function isNumber(value: number): boolean {
  return typeof value === 'number'
}

function isNumberOrNull(value: any): boolean {
  return isNumber(value) || isNull(value)
}

function isString(value: string): boolean {
  return typeof value === 'string'
}

function isBetween(value: number, start: number, end: number): boolean {
  return value >= start && value <= end
}

function isNull(value: number): boolean {
  return value === null
}

function isNotEmpty(value: any): boolean {
  return value.length > 0
}

export function isObject(value: any): boolean {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function isNotEmptyString(value: any): boolean {
  return isString(value) && isNotEmpty(value)
}
