<script setup lang="ts">
import ActivityItem from '@/components/activities/ActivityItem.vue'
import TheActivityForm from '@/components/activities/TheActivityForm.vue'
import TheEmptyState from '@/components/ui/TheEmptyState.vue'
import { activities } from '@/modules/activities'
import { IconName } from '@/types'
</script>

<template>
  <div class="flex grow flex-col px-2">
    <ul v-if="activities.length" class="grow divide-y">
      <ActivityItem v-for="activity in activities" :key="activity.id" :activity="activity" />
    </ul>

    <TheEmptyState :icon-name="IconName.FACE_FROWN" v-else />

    <TheActivityForm />
  </div>
</template>
