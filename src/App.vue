<template>
  <chris-button>123</chris-button>
  <chris-button></chris-button>
  <chris-button type="primary">123</chris-button>
  <chris-button type="success" ref="buttonRef" @click="handleClick">123</chris-button>
  <chris-button type="info">123</chris-button>
  <chris-button type="warning">123</chris-button>
  <chris-button type="danger">123</chris-button>
  <chris-button type="danger" circle>123</chris-button>
  <cr-button type="danger" circle>{{ $echo('chris') }}</cr-button>
  <cr-button type="warning">{{ inject('test') }}</cr-button>
  <a href="#">123</a>
</template>
<script setup lang="ts">
import { onMounted, useTemplateRef, inject } from 'vue'
import type { ButtonInstance } from '@/components/Button/types'
import ChrisButton from '@/components/Button/Button.vue'

/**
 * 1. 'buttonRef.value' 绑定的是 defineExpose 暴露的 ref，而不是ref名 _ref
 * @example
 * const ref = useTemplateRef('_ref')
 * defineExpose({
 *   ref,
 * })
 * 所以 buttonRef.value.ref 为按钮实例的 ref 引用
 *
 * 2. ButtonInstance 中定义的属性名期待为 defineExpose 暴露的 ref
 * @example
 * export interface ButtonInstance {
 *   ref: HTMLButtonElement
 * }
 */

const buttonRef = useTemplateRef<ButtonInstance>('buttonRef')

const handleClick = () => {
  console.log(111)
}
</script>

<style scoped></style>
