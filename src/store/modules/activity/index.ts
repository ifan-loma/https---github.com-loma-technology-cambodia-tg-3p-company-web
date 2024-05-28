import { defineStore } from 'pinia';
import { postactivityActiveList } from '@/api';

export const useActivityStore = defineStore('activityStore', {
    state() {
        return {
            activeActivities: [] as Request_API.activityActiveListsRes[],
        };
    },
    getters: {
        getactivityActiveList: state => state.activeActivities,
    },
    actions: {
        async getMerchantMappedActivities() {
            const { datas } = await postactivityActiveList();
            this.activeActivities = datas || [];
        },
    },
});
