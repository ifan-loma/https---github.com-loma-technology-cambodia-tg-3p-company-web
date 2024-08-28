import { useGameVenueStore } from '@/store';

export default function useAllGameVenueList() {
    const gameVenueStore = useGameVenueStore();

    const gameVenueList = computed(() => gameVenueStore.getGameVenueList);

    const groupedByCategory = computed(() =>
        gameVenueStore.getGameVenueList.reduce((acc: any[], item: any, index) => {
            const { gameCategoryId, gameCategory } = item;
            let category = acc.find(category => category.key === gameCategory + gameCategoryId);
            if (!category) {
                category = { key: gameCategory + gameCategoryId, label: gameCategory, children: [] };
                acc.push(category);
            }
            item.key = item.gameVenueId;
            item.label = item.gameVenueName;
            category.children.push(item);
            return acc;
        }, []),
    );

    const setGameVenueList = gameVenueStore.setGameVenueList;

    if (!gameVenueStore.getGameVenueList.length) {
        gameVenueStore.setGameVenueList();
    }

    return {
        gameVenueList,
        groupedByCategory,
        setGameVenueList,
    };
}
