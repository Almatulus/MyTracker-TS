<script setup lang="ts">
import { routeTo, currentPage } from '@/modules/router.js'
import { computed } from 'vue'
import VIcon from '../ui/VIcon.vue'
import { scrollToCurrentHour } from '@/modules/timelineItems.js'
import { type MenuItem, PageName } from '@/types.js'

const props = defineProps<{
  menuItem: MenuItem
}>()

const classes = computed((): string[] => [
  'flex flex-col items-center capitalize font-medium p-2',
  props.menuItem.page === currentPage.value ? 'bg-gray-200' : 'hover:bg-gray-100',
])

function handleClick(): void {
  currentPage.value === PageName.timeline && props.menuItem.page === PageName.timeline
    ? scrollToCurrentHour(true)
    : routeTo(props.menuItem.page)
}
</script>

<template>
  <li class="flex-1">
    <a :href="`#${menuItem.page}`" :class="classes" @click="handleClick">
      <VIcon class="h-6 w-6" :name="menuItem.icon"></VIcon>{{ menuItem.page }}
    </a>
  </li>
</template>
