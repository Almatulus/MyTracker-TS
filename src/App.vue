<script setup lang="ts">
import TheHeader from './components/layout/TheHeader.vue'
import TheNav from './components/layout/TheNav.vue'
import { currentPage } from './modules/router.js'
import { routes } from './modules/router.js'
</script>

<template>
  <TheHeader />

  <main class="flex grow flex-col">
    <KeepAlive>
      <component :is="routes[currentPage]" />
    </KeepAlive>
  </main>

  <TheNav />
</template>
