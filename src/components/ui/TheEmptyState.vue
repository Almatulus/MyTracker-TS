<script setup lang="ts">
import type { IconName } from '@/types.js'
import VIcon from './VIcon.vue'

withDefaults(
  defineProps<{
    iconName: IconName
    text?: string
  }>(),
  {
    text: `You don't have any activities`,
  },
)
</script>

<template>
  <div class="flex grow flex-col items-center justify-center gap-3">
    <VIcon :name="iconName" class="h-25 text-gray-900" />
    <span class="text-gray-700">{{ text }}</span>
  </div>
</template>
