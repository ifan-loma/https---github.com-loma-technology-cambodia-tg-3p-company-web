<script setup lang="ts">
import { useAppStore } from '@/store'

const appStore = useAppStore()
</script>

<template>
  <n-popover placement="bottom" trigger="click" arrow-point-to-center class="!p-0">
    <template #trigger>
      <n-tooltip placement="bottom" trigger="hover">
        <template #trigger>
          <CommonWrapper>
            <n-badge dot type="info" :offset="[-5, 8]">
              <nova-icon icon="ic:baseline-notifications-none" :size="26" :color="appStore.colorMode === 'dark' ? '#CCC' : ' #444444'" />
            </n-badge>
          </CommonWrapper>
        </template>
        <span>{{ $t('app.notificationsTips') }}</span>
      </n-tooltip>
    </template>
  </n-popover>
</template>
