import { ComponentPublicInstance } from 'vue'
import {
  BUTTON_TYPE_DANGER,
  BUTTON_TYPE_NEGATIVE,
  BUTTON_TYPE_NEUTRAL,
  BUTTON_TYPE_PRIMARY,
  BUTTON_TYPE_SUCCESS,
  PAGE_ACTIVITIES,
  PAGE_PROGRESS,
  PAGE_TIMELINE,
} from './constants'

export interface State {
  timelineItems: TimelineItem[]
  activities: Activity[]
  lastActiveAt: Date
}

export interface Activity {
  id: string
  name: string
  secondsToComplete: number | null
}

export interface SelectOption<T = string> {
  label: string
  value: T
}

export interface TimelineItem {
  activityId: Activity['id'] | null
  activitySeconds: number
  hour: number
  isActive: boolean
}

export type PageName = typeof PAGE_TIMELINE | typeof PAGE_ACTIVITIES | typeof PAGE_PROGRESS

export interface MenuItem {
  page: PageName
  icon: string
}

export type ButtonType =
  | typeof BUTTON_TYPE_NEUTRAL
  | typeof BUTTON_TYPE_PRIMARY
  | typeof BUTTON_TYPE_DANGER
  | typeof BUTTON_TYPE_NEGATIVE
  | typeof BUTTON_TYPE_SUCCESS

export enum ProgressColorClass {
  RED = 'bg-red-500',
  YELLOW = 'bg-yellow-500',
  BLUE = 'bg-blue-500',
  GREEN = 'bg-green-500',
}
