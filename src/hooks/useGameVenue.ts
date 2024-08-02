/*
 * @Author: your name
 * @Date: 2024-07-31 14:39:35
 * @LastEditors: your name
 * @LastEditTime: 2024-08-01 11:33:39
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\hooks\useGameVenue.ts
 */
import { useGameVenueStore } from '@/store';

export default function useGameVenue() {
    const gameVenueStore = useGameVenueStore();

    const gameVenueList = computed(() => gameVenueStore.getGameVenueList || []);

    //const getMerchantMappedGameVenues = gameVenueStore.getMerchantMappedGameVenues;

    // if (gameVenueStore.getGameVenueList.length === 0) {
    //     gameVenueStore.getMerchantMappedGameVenues();
    // }

    return {
        gameVenueList,
        //getMerchantMappedGameVenues,
    };
}
