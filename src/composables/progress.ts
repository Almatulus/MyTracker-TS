import { calculateActivityCompletionPercentage } from '@/modules/activities'
import { computed, type ComputedRef } from 'vue'
import { formatSeconds, getProgressColorClasses } from '@/functions'
import { calculateTrackedActivitySeconds, timelineItems } from '@/modules/timelineItems'
import type { Activity, ProgressColorClass } from '@/types'

export function useProgress(activity: Activity): {
  percent: ComputedRef<number>
  colorClasses: ComputedRef<ProgressColorClass>
  progressTag: ComputedRef<string>
} {
  const percent = computed((): number =>
    calculateActivityCompletionPercentage(
      activity,
      calculateTrackedActivitySeconds(timelineItems.value, activity),
    ),
  )

  const colorClasses = computed((): ProgressColorClass => getProgressColorClasses(percent.value))

  const progressTag = computed(
    (): string =>
      `${formatSeconds(calculateTrackedActivitySeconds(timelineItems.value, activity))} / ${formatSeconds(activity.secondsToComplete ?? 0)}`,
  )

  return {
    percent,
    colorClasses,
    progressTag,
  }
}
