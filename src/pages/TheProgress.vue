<script setup lang="ts">
import ProgressItem from '@/components/progress/ProgressItem.vue'
import { trackedActivities } from '@/modules/activities'
import TheEmptyState from '@/components/ui/TheEmptyState.vue'
import { IconName } from '@/types'
</script>

<template>
  <ul v-if="trackedActivities.length" class="divide-y">
    <ProgressItem v-for="activity in trackedActivities" :key="activity.id" :activity="activity" />
  </ul>
  <TheEmptyState
    text="You don't have any tracked activities"
    :icon-name="IconName.CLIPBOARD_DOCUMENT_LIST"
    v-else
  />
</template>
