<script setup lang="ts">
import { useAppStore } from '@/store'

const appStore = useAppStore()
</script>

<template>
  <n-tooltip placement="bottom" trigger="hover">
    <template #trigger>
      <CommonWrapper @click="appStore.toggleCollapse()">
        <nova-icon v-if="appStore.collapsed" icon="lucide:panel-left-close" :size="24" />
        <nova-icon v-else icon="lucide:panel-left-open" :size="24" />
      </CommonWrapper>
    </template>
    <span>{{ $t('app.toggleSider') }}</span>
  </n-tooltip>
</template>

<style scoped></style>
