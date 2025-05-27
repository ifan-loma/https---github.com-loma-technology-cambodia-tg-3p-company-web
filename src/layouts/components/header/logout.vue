<script setup lang="ts">
import { useAppStore, useAuthStore } from '@/store'

const { t } = useI18n()

const { logout } = useAuthStore()
const appStore = useAppStore()

function handleSelect(key: string | number) {
  if (key === 'loginOut') {
    window.$dialog?.info({
      title: t('app.loginOutTitle'),
      content: t('app.loginOutContent'),
      positiveText: t('common.confirm'),
      negativeText: t('common.cancel'),
      onPositiveClick: () => {
        logout()
      },
    })
  }
}

const time = ref('')
function showCurrentTime() {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1 < 10 ? `0${now.getMonth() + 1}` : now.getMonth() + 1 // getMonth() 方法返回的是0-11，所以需要加1
  const day = now.getDate() < 10 ? `0${now.getDate()}` : now.getDate()
  const hours = now.getHours() < 10 ? `0${now.getHours()}` : now.getHours()
  const minutes = now.getMinutes() < 10 ? `0${now.getMinutes()}` : now.getMinutes()
  const seconds = now.getSeconds() < 10 ? `0${now.getSeconds()}` : now.getSeconds()
  time.value = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

showCurrentTime()

// 如果你想每秒更新时间，可以使用setInterval
setInterval(showCurrentTime, 1000)
</script>

<template>
  <div class="flex justify-center text-#ffffff mb-15px px-8px">
    <n-button
      type="primary" secondary icon-placement="right" :circle="appStore.collapsed" size="large"
      :style="{ width: appStore.collapsed ? '40px' : '100%' }" @click="handleSelect('loginOut')"
    >
      <template #icon>
        <nova-icon
          icon="cuida:logout-outline" :color="useAppStore().storeColorMode === 'dark' ? '#ffffff' : '#444'"
          :size="appStore.collapsed ? 20 : 16"
        />
      </template>
      <span
        v-if="!appStore.collapsed"
        :style="{ color: useAppStore().storeColorMode === 'dark' ? '#ccc' : '#444' }"
        class="font-700 text-12px"
      >{{ time }}</span>
    </n-button>
  </div>
</template>
