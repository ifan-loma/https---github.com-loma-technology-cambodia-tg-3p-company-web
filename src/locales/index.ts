import { createI18n } from 'vue-i18n'
import enUS from './lang/en-US.json'
import zhCN from './lang/zh-CN.json'

const STORAGE_PREFIX = import.meta.env.VITE_STORAGE_PREFIX
const { VITE_DEFAULT_LANG } = import.meta.env

const messages = {
  zhCN: {
    ...zhCN,
  },
  enUS: {
    ...enUS,
  },
}

const lang = JSON.parse(window.localStorage.getItem(`${STORAGE_PREFIX}lang`) || '{}')

export const i18n = createI18n({
  fallbackWarn: false,
  legacy: false,
  locale: lang?.value || VITE_DEFAULT_LANG, // 默认显示语言
  allowComposition: true,
  globalInjection: true,
  warnHtmlMessage: false,
  messages,
})
