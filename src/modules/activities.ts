import { ref, computed } from 'vue'
import { HUNDRED_PERCENT } from '../constants'
import type { Activity, SelectOption, State } from '../types'

export const activities = ref<Activity[]>([])

export const activitySelectOptions = computed<SelectOption[]>(() =>
  generateActivitySelectOptions(activities.value),
)

export const trackedActivities = computed<Activity[]>(() =>
  activities.value.filter((activity): boolean => activity.secondsToComplete !== 0),
)

export function initializeActivities(state: State): void {
  activities.value = state.activities || []
}

export function updateActivity(activity: Activity, fields: Partial<Activity>): Activity {
  return Object.assign(activity, fields)
}

export function createActivity(activity: Activity): void {
  activities.value.push(activity)
}

export function deleteActivity(activity: Activity): void {
  activities.value.splice(activities.value.indexOf(activity), 1)
}

export function calculateActivityCompletionPercentage(
  { secondsToComplete }: Activity,
  trackedSeconds: number,
): number {
  if (secondsToComplete === null || secondsToComplete === 0) {
    return 0
  }

  return Math.floor((trackedSeconds * HUNDRED_PERCENT) / secondsToComplete)
}

export function calculateCompletionPercentage(totalTrackedSeconds: number): number {
  return Math.floor((totalTrackedSeconds * HUNDRED_PERCENT) / totalActivitySecondsToComplete.value)
}

const totalActivitySecondsToComplete = computed<number>(() => {
  return trackedActivities.value
    .map(({ secondsToComplete }: Activity): number => secondsToComplete ?? 0)
    .reduce((total, seconds): number => {
      total += seconds
      return total
    }, 0)
})

function generateActivitySelectOptions(activities: Activity[]): SelectOption[] {
  return activities.map((activity): SelectOption => {
    return {
      label: activity.name,
      value: activity.id,
    }
  })
}
