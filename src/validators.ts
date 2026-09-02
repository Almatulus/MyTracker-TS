import { MENU_ITEMS } from './constants'
import { ICONS } from './modules/icons'
import type { PageName } from './types'

export function isPageValid(page: PageName): boolean {
  return MENU_ITEMS.some((menuItem) => menuItem.page === page)
}

export function isIconValid(icon: any): boolean {
  return Object.hasOwn(ICONS, icon)
}

export function isNumber(value: number): boolean {
  return typeof value === 'number'
}

export function isObject(value: any): boolean {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}
