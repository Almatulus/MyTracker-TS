<script setup lang="ts">
import VButton from '../ui/VButton.vue'
import { computed } from 'vue'
import { formatSeconds } from '@/functions.js'
import VIcon from '../ui/VIcon.vue'
import {
  isTimerRunning,
  resetTimelineItemTimer,
  startTimelineItemTimer,
  stopTimelineItemTimer,
} from '@/modules/timelineItemTimer.js'
import { now } from '@/modules/time.js'
import { IconName, ButtonType, type TimelineItem } from '@/types.js'

const props = defineProps<{
  timelineItem: TimelineItem
}>()

const formattedSeconds = computed((): string => formatSeconds(props.timelineItem.activitySeconds))
</script>

<template>
  <div class="flex items-center gap-2">
    <VButton
      :disabled="!timelineItem.activitySeconds"
      @click="resetTimelineItemTimer(props.timelineItem)"
      :type="ButtonType.negative"
      class="p-1"
    >
      <VIcon :name="IconName.ARROW_PATH" />
    </VButton>

    <span class="flex grow rounded bg-gray-200 px-2 py-1 font-mono text-lg">{{
      formattedSeconds
    }}</span>

    <VButton
      v-if="isTimerRunning && timelineItem.hour === now.getHours()"
      @click="stopTimelineItemTimer"
      :type="ButtonType.danger"
      class="p-1"
    >
      <VIcon :name="IconName.PAUSE" />
    </VButton>

    <VButton
      v-else
      @click="startTimelineItemTimer(timelineItem)"
      :disabled="timelineItem.hour !== now.getHours()"
      :type="ButtonType.success"
      class="p-1"
    >
      <VIcon :name="IconName.PLAY" />
    </VButton>
  </div>
</template>
