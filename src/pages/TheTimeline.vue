<script setup lang="ts">
import TimelineItem from '@/components/timeline/TimelineItem.vue'
import { onActivated } from 'vue'
import { timelineItems, timelineRefs } from '@/modules/timelineItems'
import { scrollToCurrentHour } from '@/modules/timelineItems'
import TheTimelineIndicator from '@/components/timeline/TheTimelineIndicator.vue'

onActivated(scrollToCurrentHour)
</script>

<template>
  <div class="relative mt-10">
    <TheTimelineIndicator />
    <ul>
      <TimelineItem
        v-for="timeline in timelineItems"
        :key="timeline.hour"
        :timeline-item="timeline"
        ref="timelineRefs"
      />
    </ul>
  </div>
</template>
