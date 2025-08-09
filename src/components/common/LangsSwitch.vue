<!-- <script setup lang="tsx">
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
    <div class="flex items-center pr-10px">
      <nova-icon icon={option.icon as string} size={24} />
      <span class="pl-8px text-14px leading-1">{{ default: () => option.label }}</span>
    </div>
  )
}
</script>

<template>
  <div class="mx-15px">
    <n-select
      v-model:show="selectShow" v-model:value="appStore.lang" placement="bottom" :options="options"
      :render-label="renderLabel" :consistent-menu-width="false" @update:value="appStore.setAppLang"
    >
      <template #arrow>
        <transition name="slide-left">
          <nova-icon
            v-if="selectShow" icon="icon-park-outline:up"
            :color="appStore.colorMode === 'dark' ? '#CCC' : ' #444'"
          />
          <nova-icon v-else icon="icon-park-outline:down" :color="appStore.colorMode === 'dark' ? '#CCC' : ' #444'" />
        </transition>
      </template>
    </n-select>
  </div>
</template>

<style scoped lang="scss">
    :deep(.n-base-selection__border) {
        display: none !important;
    }
</style> -->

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

function renderLabel(option: SelectOption) {
  return (
    <div class="flex items-center pr-10px">
      <nova-icon icon={option.icon as string} size={24} />
      <span class="pl-8px text-14px leading-1">{{ default: () => option.label }}</span>
    </div>
  )
}
</script>

<template>
  <n-popselect :value="appStore.lang" :render-label="renderLabel" :options="options" trigger="click" class="w-160px" @update:value="appStore.setAppLang">
    <CommonWrapper>
      <nova-icon :icon="options.find(v => v.value === appStore.lang)?.icon" :size="24" />
      <div class="text-14px leading-1 min-w-60px">
        {{ options.find(v => v.value === appStore.lang)?.label }}
      </div>
    </CommonWrapper>
  </n-popselect>
</template>

<style scoped></style>
