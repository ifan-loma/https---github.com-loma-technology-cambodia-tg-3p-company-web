<script setup lang="ts">
import { naiveI18nOptions } from '@/utils'
import { darkTheme } from 'naive-ui'
import { useAppStore } from './store'

const appStore = useAppStore()

const naiveLocale = computed(() => {
  return naiveI18nOptions[appStore.lang] ? naiveI18nOptions[appStore.lang] : naiveI18nOptions.zhCN
},
)

const darkThemeOverrides = {
  common: {
    popoverColor: '#1C1C1C',
    tableColor: '#1C1C1C',
    cardColor: '#1C1C1C',
    modalColor: '#1C1C1C',
    bodyColor: '#1C1C1C',
    textColorBase: 'red',
    primaryColor: '#25B6FF',
    primaryColorHover: '#3fbfff',
    primaryColorPressed: '#0cadff',
    primaryColorSuppl: '#3fbfff',
    infoColor: '#25B6FF',
    infoColorHover: '#3fbfff',
    infoColorPressed: '#0cadff',
    infoColorSuppl: '#3fbfff',
    successColor: '#4AA785',
    successColorHover: '#56b492',
    successColorPressed: '#429577',
    successColorSuppl: '#56b492',
    warningColor: '#FFC555',
    warningColorHover: '#ffce6f',
    warningColorPressed: '#ffbc3c',
    warningColorSuppl: '#ffce6f',
    errorColor: '#FF2B25',
    errorColorHover: '#ff443f',
    errorColorPressed: '#ff120c',
    errorColorSuppl: '#ff443f',
  },
  Select: {
    peers: {
      InternalSelection: {
        color: 'none',
      },
    },
  },
}

const breakpoints = { xs: 0, s: 640, m: 1024, l: 1280, xl: 1536, xxl: 1920 }
</script>

<template>
  <n-config-provider
    class="wh-full" inline-theme-disabled :theme="appStore.colorMode === 'dark' ? darkTheme : null"
    :locale="naiveLocale.locale" :date-locale="naiveLocale.dateLocale" :theme-overrides="appStore.colorMode === 'dark' ? darkThemeOverrides : appStore.theme"
    :breakpoints="breakpoints"
  >
    <naive-provider>
      <router-view />
      <Watermark :show-watermark="appStore.showWatermark" />
    </naive-provider>
  </n-config-provider>
</template>
