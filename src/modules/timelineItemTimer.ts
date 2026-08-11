import { ref } from 'vue'
import { updateTimelineItem, activeTimelineItem } from './timelineItems'
import { MILLISECONDS_IN_SECOND } from '../constants'
import type { TimelineItem } from '@/types'

const timelineItemTimer = ref<number | undefined>()
export const isTimerRunning = ref<boolean>(false)

export function startTimelineItemTimer(timelineItem?: TimelineItem): void {
  timelineItem = timelineItem ?? activeTimelineItem.value

  updateTimelineItem(timelineItem as any, { isActive: true })

  timelineItemTimer.value = setInterval((): void => {
    updateTimelineItem(timelineItem as any, {
      activitySeconds: (timelineItem as any).activitySeconds + 1,
    })
  }, MILLISECONDS_IN_SECOND)

  isTimerRunning.value = true
}

export function stopTimelineItemTimer(): void {
  updateTimelineItem(activeTimelineItem as any.value, { isActive: false })

  clearInterval(timelineItemTimer.value)

  isTimerRunning.value = false
}

export function resetTimelineItemTimer(timelineItem: TimelineItem): void {
  updateTimelineItem(timelineItem, { activitySeconds: 0 })

  if (activeTimelineItem.value) stopTimelineItemTimer()
}
