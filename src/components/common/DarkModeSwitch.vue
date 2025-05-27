<script setup lang="ts">
import { useAppStore } from '@/store'
import dark from '@/assets/dark.png'
import light from '@/assets/light.png'

const appStore = useAppStore()
</script>

<template>
  <div class="flex items-center">
    <n-image
      v-if="appStore.storeColorMode === 'dark'" class="cursor-pointer" :src="dark" style="width:103px;height:36px"
      preview-disabled @click="() => appStore.setColorMode('light')"
    />
    <n-image
      v-if="appStore.storeColorMode === 'light' || appStore.storeColorMode === 'auto'" class="cursor-pointer" :src="light" style="width:103px;height:36px"
      preview-disabled @click="() => appStore.setColorMode('dark')"
    />
  </div>
</template>
