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
  timelineItems: any[]
  activities: Activity[]
  lastActiveAt: Date
}

export interface Activity {
  id: string
  name: string
  secondsToComplete: number
}

export interface ActivitySelectOption {
  label: string
  value: string
}

export interface TimelineItem {
  activityId: string | null
  activitySeconds: number
  hour: number
  isActive: boolean
}

export type PageName = typeof PAGE_TIMELINE | typeof PAGE_ACTIVITIES | typeof PAGE_PROGRESS

export interface MenuItem {
  page: PageName
  icon: any
}

export type ButtonType =
  | typeof BUTTON_TYPE_NEUTRAL
  | typeof BUTTON_TYPE_PRIMARY
  | typeof BUTTON_TYPE_DANGER
  | typeof BUTTON_TYPE_NEGATIVE
  | typeof BUTTON_TYPE_SUCCESS
