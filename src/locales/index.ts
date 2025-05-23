import { local } from '@/utils'
import { createI18n } from 'vue-i18n'
import enUS from './lang/en-US.json'
import zhCN from './lang/zh-CN.json'

const { VITE_DEFAULT_LANG } = import.meta.env

const messages = {
  'zh-CN': {
    ...zhCN,
  },
  'en-US': {
    ...enUS,
  },
}

export const i18n = createI18n({
  fallbackWarn: false,
  legacy: false,
  locale: local.get('lang') || VITE_DEFAULT_LANG, // 默认显示语言
  allowComposition: true,
  globalInjection: true,
  warnHtmlMessage: false,
  messages,
})
