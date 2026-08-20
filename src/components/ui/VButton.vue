<script lang="ts">
import {
  BUTTON_TYPE_NEUTRAL,
  BUTTON_TYPE_PRIMARY,
  BUTTON_TYPE_DANGER,
  BUTTON_TYPE_NEGATIVE,
  BUTTON_TYPE_SUCCESS,
} from '@/constants'
import { computed } from 'vue'
import type { ButtonType } from '@/types'

const buttonType: Record<ButtonType, string> = {
  [BUTTON_TYPE_NEUTRAL]: 'bg-gray-300',
  [BUTTON_TYPE_PRIMARY]: 'bg-blue-400 text-white',
  [BUTTON_TYPE_NEGATIVE]: 'bg-red-400 text-white',
  [BUTTON_TYPE_DANGER]: 'bg-yellow-400 text-black',
  [BUTTON_TYPE_SUCCESS]: 'bg-green-400 text-white',
}
</script>

<script setup lang="ts">
const props = withDefaults(defineProps<{ type?: ButtonType }>(), {
  type: BUTTON_TYPE_NEUTRAL,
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
