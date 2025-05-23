<script setup lang="tsx">
import { useAppStore } from '@/store'
import type { SelectOption } from 'naive-ui'

const appStore = useAppStore()
const options = [
  {
    label: '简体中文',
    value: 'zhCN',
    icon: 'circle-flags:cn',
  },
  {
    label: 'EngLish',
    value: 'enUS',
    icon: 'circle-flags:us',
  },
]

const selectShow = ref(false)
function renderLabel(option: SelectOption) {
  return (
    <div class="flex items-center">
      <nova-icon icon={option.icon as string} size={24} />
      <span class="pl-8px">{{ default: () => option.label }}</span>
    </div>
  )
}
</script>

<template>
  <div class="flex">
    <n-select
      v-model:show="selectShow"
      v-model:value="appStore.lang"
      placement="bottom"
      :options="options"
      :render-label="renderLabel"
      class="w-150px"
      @update:value="appStore.setAppLang"
    >
      <template #arrow>
        <transition name="slide-left">
          <nova-icon v-if="selectShow" icon="icon-park-outline:up" color="#000" />
          <nova-icon v-else icon="icon-park-outline:down" color="#000" />
        </transition>
      </template>
    </n-select>
  </div>
</template>

<style scoped lang="scss">
    :deep(.n-base-selection__border) {
        display: none !important;
    }
</style>
