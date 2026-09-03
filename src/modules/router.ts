import { ref, type Component } from 'vue'
import { MENU_ITEMS } from '../constants'
import TheTimeline from '../pages/TheTimeline.vue'
import TheActivities from '../pages/TheActivities.vue'
import TheProgress from '../pages/TheProgress.vue'
import { PageName } from '../types'

export const routes: Record<PageName, Component> = {
  [PageName.timeline]: TheTimeline,
  [PageName.activities]: TheActivities,
  [PageName.progress]: TheProgress,
}

function normalizeHash(): PageName {
  const page = window.location.hash.slice(1)

  if (MENU_ITEMS.some((menuItem) => menuItem.page === page)) {
    return page as PageName
  }

  window.location.hash = PageName.timeline

  return PageName.timeline
}

export const currentPage = ref<PageName>(normalizeHash())

export const timelineRef = ref()

export function routeTo(page: PageName): void {
  document.body.scrollIntoView()

  currentPage.value = page
}
