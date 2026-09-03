<script lang="ts">
import { computed } from 'vue'
import { ButtonType } from '@/types'

const buttonType: Record<ButtonType, string> = {
  [ButtonType.neutral]: 'bg-gray-300',
  [ButtonType.primary]: 'bg-blue-400 text-white',
  [ButtonType.negative]: 'bg-red-400 text-white',
  [ButtonType.danger]: 'bg-yellow-400 text-black',
  [ButtonType.success]: 'bg-green-400 text-white',
}
</script>

<script setup lang="ts">
const props = withDefaults(defineProps<{ type?: ButtonType }>(), {
  type: ButtonType.neutral,
})

const classes = computed(() => [
  'rounded enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 hover:brightness-70',
  buttonType[props.type],
])
</script>

<template>
  <button :class="classes">
    <slot></slot>
  </button>
</template>
