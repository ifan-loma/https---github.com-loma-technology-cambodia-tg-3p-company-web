import { useGameVenueStore } from '@/store';

export default function useGameVenue() {
    const gameVenueStore = useGameVenueStore();

    const gameVenueList = computed(() => gameVenueStore.gameVenueList || []);

    const getMerchantMappedGameVenues = gameVenueStore.getMerchantMappedGameVenues;

    if (gameVenueStore.getMerchantMappedGameVenues.length === 0) {
        gameVenueStore.getMerchantMappedGameVenues();
    }

    return {
        gameVenueList,
        getMerchantMappedGameVenues,
    };
}
