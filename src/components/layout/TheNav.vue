<script setup lang="ts">
import NavItem from './NavItem.vue'
import { MENU_ITEMS } from '@/constants.js'
</script>

<template>
  <nav class="sticky bottom-0 border-t border-gray-400 bg-white">
    <ul class="flex items-center justify-around">
      <NavItem v-for="menuItem in MENU_ITEMS" :key="menuItem.page" :menu-item="menuItem" />
    </ul>
  </nav>
</template>
