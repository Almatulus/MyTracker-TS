import { ref } from 'vue'
import { PAGE_ACTIVITIES, PAGE_PROGRESS, PAGE_TIMELINE } from '../constants'
import { isPageValid } from '../validators.js'
import TheTimeline from '../pages/TheTimeline.vue'
import TheActivities from '../pages/TheActivities.vue'
import TheProgress from '../pages/TheProgress.vue'
import type { PageName } from '../types'
import type { Component } from 'vue'

export const routes: Record<PageName, Component> = {
  [PAGE_TIMELINE]: TheTimeline,
  [PAGE_ACTIVITIES]: TheActivities,
  [PAGE_PROGRESS]: TheProgress,
}

function normalizeHash(): PageName {
  const page = window.location.hash.slice(1)

  if (isPageValid(page)) {
    return page as PageName
  }

  window.location.hash = PAGE_TIMELINE

  return PAGE_TIMELINE
}

export const currentPage = ref<PageName>(normalizeHash())

export const timelineRef = ref()

export function routeTo(page: PageName): void {
  document.body.scrollIntoView()

  currentPage.value = page
}
