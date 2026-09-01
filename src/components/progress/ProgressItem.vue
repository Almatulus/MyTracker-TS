<script setup lang="ts">
import { useProgress } from '@/composables/progress'
import { HUNDRED_PERCENT } from '@/constants'
import type { Activity } from '@/types'

const props = defineProps<{ activity: Activity }>()

const { colorClasses, percent, progressTag } = useProgress(props.activity)
</script>

<template>
  <li class="flex flex-col gap-1 p-4">
    <div class="truncate text-lg">{{ activity.name }}</div>
    <div class="h-5 overflow-hidden rounded bg-neutral-200">
      <div
        class="h-full"
        :class="['transition-all', colorClasses]"
        :style="{ width: Math.min(percent, HUNDRED_PERCENT) + '%' }"
      ></div>
    </div>
    <div class="flex justify-between font-mono">
      <span>{{ percent }}%</span>
      <span>{{ progressTag }}</span>
    </div>
  </li>
</template>
