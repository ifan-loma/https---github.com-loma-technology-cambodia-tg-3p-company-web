import { getfindAllMerchantNameAndCode } from '@/api';
import { defineStore } from 'pinia';

export const useMerchantsListStore = defineStore('merchantsList', {
    state() {
        return {
            merchantsList: <Request_API.merchantNameAndCodeRes[]>[],
        };
    },
    getters: {
        getMerchantsList: state => state.merchantsList,
    },
    actions: {
        async setMerchantsList() {
            const { datas } = await getfindAllMerchantNameAndCode();
            this.merchantsList = (datas && datas.data) || [];
        },
    },
});
