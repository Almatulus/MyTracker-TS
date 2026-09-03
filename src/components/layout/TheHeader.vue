<script setup lang="ts">
import { currentPage, routeTo } from '@/modules/router.js'
import { scrollToCurrentHour } from '@/modules/timelineItems'
import VIcon from '../ui/VIcon.vue'
import TheHeaderProgress from './TheHeaderProgress.vue'
import { IconName, PageName } from '@/types.js'

function handleClick(): void {
  currentPage.value === PageName.timeline ? scrollToCurrentHour(true) : routeTo(PageName.timeline)
}
</script>

<template>
  <header
    class="sticky top-0 z-50 flex items-center justify-between border-b border-gray-400 bg-white p-2"
  >
    <a :href="`#${PageName.timeline}`" class="flex items-center rounded" @click="handleClick">
      <VIcon :name="IconName.CLOCK" class="w-10" />
      <p class="font-semibold">AlmaTracker</p>
    </a>

    <TheHeaderProgress />
  </header>
</template>
