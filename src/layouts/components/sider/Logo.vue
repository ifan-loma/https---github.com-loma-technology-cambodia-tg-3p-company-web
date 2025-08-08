<script setup lang="ts">
import { useAppStore } from '@/store'

const router = useRouter()
const appStore = useAppStore()

const name = import.meta.env.VITE_APP_NAME
</script>

<template>
  <div
    v-if="appStore.showLogo"
    class="h-60px text-xl flex items-center cursor-pointer gap-2 p-x-4"
    @click="router.push('/')"
  >
    <n-avatar
      round
      src="/logo.png"
      object-fit="contain"
      color="#FFF"
    />
    <span
      v-show="!appStore.collapsed"
      class="text-ellipsis overflow-hidden whitespace-nowrap text-16px font-bold"
    >{{ $t(name) }}</span>
  </div>
</template>

<style scoped></style>
