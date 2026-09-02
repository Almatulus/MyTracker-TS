<script setup lang="ts">
import VSelect from '../ui/VSelect.vue'
import TimelineHour from './TimelineHour.vue'
import { computed } from 'vue'
import TimelineStopWatch from './TimelineStopWatch.vue'
import { activitySelectOptions } from '@/modules/activities.js'
import { scrollToHour, updateTimelineItem } from '@/modules/timelineItems.js'
import type { TimelineItem } from '@/types.js'

const props = defineProps<{
  timelineItem: TimelineItem
}>()

const modelValue = computed({
  get() {
    return props.timelineItem.activityId
  },
  set(val) {
    updateTimelineItem(props.timelineItem, { activityId: val })
  },
})
</script>

<template>
  <li ref="liRef" class="relative flex flex-col gap-2 border-t border-gray-200 px-4 py-10">
    <VSelect v-model="modelValue" :options="activitySelectOptions" placeholder="Rest" />
    <TimelineHour
      :hour="props.timelineItem.hour"
      @click.prevent="scrollToHour(timelineItem.hour)"
    />
    <TimelineStopWatch :timeline-item="timelineItem" />
  </li>
</template>
