import { defineStore } from 'pinia';
import { postactivityActiveList } from '@/api';

export const useActivityStore = defineStore('activityStore', {
    persist: {
        paths: ['activity'],
    },
    state() {
        return {
            activeActivities: [] as any[],
        };
    },
    getters: {
        getactivityActiveList: state => state.activeActivities,
    },
    actions: {
        async getMerchantMappedActivities() {
            const { datas } = await postactivityActiveList();

            this.activeActivities = datas.activityList || [];
        },
    },
});
