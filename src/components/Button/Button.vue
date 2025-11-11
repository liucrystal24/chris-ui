<template>
  <button
    ref="_ref"
    class="chris-button"
    :class="{
      [`chris-button--${type}`]: type,
      [`chris-button--${size}`]: size,
      'is-plain': plain,
      'is-round': round,
      'is-circle': circle,
      'is-disabled': disabled,
    }"
    :disabled="disabled"
    :autofocus="autofocus"
    :type="nativeType"
  >
    <span>
      <slot />
    </span>
  </button>
</template>
<script setup lang="ts">
import { useTemplateRef } from 'vue'
import type { ButtonProps } from './types'

defineOptions({
  name: 'ChrisButton',
})

const props = withDefaults(defineProps<ButtonProps>(), {
  nativeType: 'button',
})

const ref = useTemplateRef('_ref')

defineExpose({
  ref,
})
</script>

<style scoped></style>
