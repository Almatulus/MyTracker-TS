<script setup lang="ts">
import { PAGE_TIMELINE } from '@/constants'
import { currentPage, routeTo } from '@/modules/router.js'
import { scrollToCurrentHour } from '@/modules/timelineItems'
import VIcon from '../ui/VIcon.vue'
import { ICON_CLOCK } from '@/modules/icons.js'
import TheHeaderProgress from './TheHeaderProgress.vue'

function handleClick(): void {
  currentPage.value === PAGE_TIMELINE ? scrollToCurrentHour(true) : routeTo(PAGE_TIMELINE)
}
</script>

<template>
  <header
    class="sticky top-0 z-50 flex items-center justify-between border-b border-gray-400 bg-white p-2"
  >
    <a :href="`#${PAGE_TIMELINE}`" class="flex items-center rounded" @click="handleClick">
      <VIcon :name="ICON_CLOCK" class="w-10" />
      <p class="font-semibold">AlmaTracker</p>
    </a>

    <TheHeaderProgress />
  </header>
</template>
