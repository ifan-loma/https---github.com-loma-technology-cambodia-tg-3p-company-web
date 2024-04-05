import { defineStore } from 'pinia';
import { postquerygameVenuDropDown } from '@/api';

export const useGameVenueStore = defineStore('gameVenue', {
    persist: {
        paths: ['gameVenue'],
    },
    state() {
        return {
            gameVenueList: [] as Request_API.queryGameVenueListRes[],
        };
    },
    getters: {
        getactivityActiveList: state => state.gameVenueList,
    },
    actions: {
        async getMerchantMappedGameVenues() {
            const { datas } = await postquerygameVenuDropDown({ params: {} });
            this.gameVenueList = datas ? datas : [];
        },
    },
});
