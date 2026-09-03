import { trackedActivities, calculateCompletionPercentage } from '@/modules/activities'
import { computed, type ComputedRef } from 'vue'
import { calculateTrackedActivitySeconds, timelineItems } from '@/modules/timelineItems'
import { getProgressColorClasses } from '@/functions'
import type { ProgressColorClass } from '@/types'

export function useTotalProgress(): {
  percent: ComputedRef<number>
  colorClasses: ComputedRef<ProgressColorClass>
} {
  const totalTrackedSeconds = computed((): number => {
    return trackedActivities.value
      .map((activity): number =>
        Math.min(
          calculateTrackedActivitySeconds(timelineItems.value, activity),
          activity.secondsToComplete ?? 0,
        ),
      )
      .reduce((total, seconds): number => total + seconds, 0)
  })

  const percent = computed((): number => calculateCompletionPercentage(totalTrackedSeconds.value))

  const colorClasses = computed((): ProgressColorClass => getProgressColorClasses(percent.value))

  return {
    percent,
    colorClasses,
  }
}
