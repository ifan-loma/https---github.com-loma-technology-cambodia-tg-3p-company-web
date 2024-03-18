import { defineStore } from 'pinia';
import { postfindSysLanguageList } from '@/api';

export const useLangStore = defineStore('langStore', {
    persist: {
        paths: ['language'],
    },
    state() {
        return {
            language: '',
            languageLabelList: <Request_API.sysLanguageListRes[]>[],
        };
    },
    getters: {
        getLanguage: state => state.language,
        getlanguageLabel: state => state.languageLabelList,
    },
    actions: {
        async getLanguageList() {
            const { datas } = await postfindSysLanguageList({ params: {} });
            this.languageLabelList = (datas && datas.languageListVos) || [];
        },

        setLanguage(language: string) {
            this.language = language;
        },
    },
});
