<script setup lang="ts">
import { computed } from 'vue'
import { calculateTrackedActivitySeconds, timelineItems } from '@/modules/timelineItems'
import { formatSecondsWithSign } from '@/functions'
import type { Activity } from '@/types'

const props = defineProps<{ activity: Activity }>()

const classes = computed((): string[] => [
  `rounded p-1 font-mono `,
  remainingSeconds.value >= 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800',
])

const seconds = computed((): string => formatSecondsWithSign(remainingSeconds.value))
const remainingSeconds = computed(
  (): number =>
    calculateTrackedActivitySeconds(timelineItems.value, props.activity) -
    (props.activity.secondsToComplete ?? 0),
)
</script>

<template>
  <div :class="classes">{{ seconds }}</div>
</template>
