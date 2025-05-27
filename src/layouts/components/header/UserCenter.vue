<script setup lang="ts">
import { useAppStore, useAuthStore } from '@/store'

const { userInfo } = useAuthStore()
const appStore = useAppStore()
const router = useRouter()
</script>

<template>
  <div class="flex justify-center  mt-10px px-8px">
    <n-button
      type="primary" color="#8A8CD9" size="large" :circle="appStore.collapsed" :style="{ width: appStore.collapsed ? '40px' : '100%' }"
      @click="router.push('/userCenter')"
    >
      <template #icon>
        <nova-icon icon="lucide:user" color="#ffffff" :size="20" />
      </template>
      <span v-if="!appStore.collapsed" class="ml-10px">{{ userInfo?.userName }}</span>
    </n-button>
  </div>
</template>
