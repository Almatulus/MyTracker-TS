import { type ComponentPublicInstance, computed, ref, watch } from 'vue'
import { MIDNIGHT_HOUR, HOURS_PER_DAY } from '../constants'
import { endOfHour, isToday, now, today, toSeconds } from './time'
import { stopTimelineItemTimer } from './timelineItemTimer'
import type { State, TimelineItem, Activity, Hour } from '@/types'

export const timelineItems = ref<TimelineItem[]>([])
export const activeTimelineItem = computed((): TimelineItem | undefined =>
  timelineItems.value.find((timelineItem): boolean => timelineItem.isActive),
)

export const timelineRefs = ref<ComponentPublicInstance[] | null>(null)

watch<Date>(now, (after, before): void => {
  if (activeTimelineItem.value && activeTimelineItem.value.hour !== after.getHours()) {
    stopTimelineItemTimer()
  }

  if (before.getHours() !== after.getHours() && after.getHours() === MIDNIGHT_HOUR) {
    resetTimelineItems()
  }
})

export function updateTimelineItem(
  timelineItem: TimelineItem,
  fields: Partial<TimelineItem>,
): TimelineItem {
  return Object.assign(timelineItem, fields)
}

export function scrollToCurrentHour(isSmooth = false): void {
  scrollToHour(today().getHours() as Hour, isSmooth)
}

export function scrollToHour(hour: Hour, isSmooth = true): void {
  const el: HTMLBodyElement | HTMLLIElement =
    hour === MIDNIGHT_HOUR || !timelineRefs.value ? document.body : timelineRefs.value[hour].$el

  el.scrollIntoView({
    block: 'center',
    behavior: isSmooth ? 'smooth' : 'instant',
  })
}

function filterTimelineItemsByActivity(
  timelineItems: TimelineItem[],
  activity: Activity,
): TimelineItem[] {
  return timelineItems.filter((timelineItem): boolean => timelineItem.activityId === activity.id)
}

export function resetTimelineItem(timelineItems: TimelineItem[], activity: Activity): void {
  filterTimelineItemsByActivity(timelineItems, activity).forEach(
    (timelineItem: TimelineItem): void => {
      updateTimelineItem(timelineItem, {
        activityId: null,
        activitySeconds:
          timelineItem.hour === today().getHours() ? (activity.secondsToComplete ?? 0) : 0,
      })
    },
  )
}

export function calculateTrackedActivitySeconds(
  timelineItems: TimelineItem[],
  activity: Activity,
): number {
  return filterTimelineItemsByActivity(timelineItems, activity)
    .map(({ activitySeconds }: TimelineItem): number => activitySeconds)
    .reduce((total: number, seconds: number): number => Math.round(seconds + total), 0)
}

export function initializeTimelineItems(state: State): void {
  const lastActiveAt = new Date(state.lastActiveAt)

  timelineItems.value = state.timelineItems ?? generateTimelineItems()

  if (activeTimelineItem.value && isToday(lastActiveAt)) {
    syncIdleSeconds(lastActiveAt)
  } else if (state.timelineItems && !isToday(lastActiveAt)) {
    resetTimelineItems()
  }
}

function resetTimelineItems(): void {
  timelineItems.value.forEach((timelineItem): void => {
    updateTimelineItem(timelineItem, {
      activitySeconds: 0,
      isActive: false,
    })
  })
}

function syncIdleSeconds(lastActiveAt: Date): void {
  if (!activeTimelineItem.value) return

  updateTimelineItem(activeTimelineItem.value, {
    activitySeconds: activeTimelineItem.value.activitySeconds + calculateIdleSeconds(lastActiveAt),
  })
}

function calculateIdleSeconds(lastActiveAt: Date): number {
  return lastActiveAt.getHours() === today().getHours()
    ? toSeconds(today().getTime() - lastActiveAt.getTime())
    : toSeconds(endOfHour(lastActiveAt).getTime() - lastActiveAt.getTime())
}

function generateTimelineItems(): TimelineItem[] {
  const timelineItems: TimelineItem[] = []
  for (let hour = MIDNIGHT_HOUR; hour < HOURS_PER_DAY; hour++) {
    timelineItems.push({
      hour: hour as Hour,
      activityId: null,
      activitySeconds: 0,
      isActive: false,
    })
  }

  return timelineItems
}
