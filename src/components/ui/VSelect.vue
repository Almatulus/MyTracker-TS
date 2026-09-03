<script setup lang="ts">
import VButton from './VButton.vue'
import VIcon from './VIcon.vue'
import { IconName, ButtonType, type SelectOption } from '@/types.js'

defineProps<{
  options: SelectOption<number | string>[]
  placeholder: string
}>()

const model = defineModel<number | string | null>()
</script>

<template>
  <div class="flex gap-2">
    <select v-model="model" class="w-full truncate rounded bg-gray-200 px-2 py-1 text-xl">
      <option :value="null" disabled>{{ placeholder }}</option>
      <option v-for="{ value, label } in options" :key="value" :value="value">
        {{ label }}
      </option>
    </select>
    <VButton :type="ButtonType.negative" @click="model = null">
      <VIcon :name="IconName.XMARK" class="h-8" />
    </VButton>
  </div>
</template>
