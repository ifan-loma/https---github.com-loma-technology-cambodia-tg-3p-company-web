import { postfindSysLanguageList } from '@/api';
import { defineStore } from 'pinia';

export const useLangStore = defineStore('langStore', {
    persist: {
        paths: ['language'],
    },
    state() {
        return {
            language: '',
            languageLabelList: [] as Request_API.languageListVos[],
        };
    },
    getters: {
        getLanguage: state => state.language,
        getlanguageLabel: state => state.languageLabelList,
    },
    actions: {
        async getLanguageList() {
            const { datas } = await postfindSysLanguageList({});
            this.languageLabelList = datas.languageListVos || [];
        },

        setLanguage(language: string) {
            this.language = language;
        },
    },
});
