import { ref, computed } from 'vue'
import { HUNDRED_PERCENT } from '../constants'

interface Activity {
  id: string
  name: string
  secondsToComplete: number
}

interface ActivitySelectOption {
  label: string
  value: string
}

export const activities = ref<Activity[]>([])

export const activitySelectOptions = computed<ActivitySelectOption[]>(() =>
  generateActivitySelectOptions(activities.value),
)

export const trackedActivities = computed<Activity[]>(() =>
  activities.value.filter((activity): boolean => activity.secondsToComplete !== 0),
)

export function initializeActivities(state: any): void {
  activities.value = state.activities || []
}

export function updateActivity(activity: Activity, fields: any): Activity {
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
  return Math.floor((trackedSeconds * HUNDRED_PERCENT) / secondsToComplete)
}

export function calculateCompletionPercentage(totalTrackedSeconds: number): number {
  return Math.floor((totalTrackedSeconds * HUNDRED_PERCENT) / totalActivitySecondsToComplete.value)
}

const totalActivitySecondsToComplete = computed<number>(() => {
  return trackedActivities.value
    .map(({ secondsToComplete }: Activity): number => secondsToComplete)
    .reduce((total, seconds): number => {
      total += seconds
      return total
    }, 0)
})

function generateActivitySelectOptions(activities: Activity[]): ActivitySelectOption[] {
  return activities.map((activity): ActivitySelectOption => {
    return {
      label: activity.name,
      value: activity.id,
    }
  })
}
