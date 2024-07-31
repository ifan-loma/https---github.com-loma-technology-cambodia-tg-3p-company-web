import { getfindAllGameVenue } from '@/api';
import { defineStore } from 'pinia';

export const useGameVenueStore = defineStore('gameVenue', {
    state() {
        return {
            gameVenueList: <Request_API.GameVenue[]>[],
        };
    },
    getters: {
        getGameVenueList: state => state.gameVenueList,
    },
    actions: {
        async setGameVenueList() {
            const { datas } = await getfindAllGameVenue({ params: { fixedParams: 1 } });
            this.gameVenueList = datas || [];
        },
    },
});
