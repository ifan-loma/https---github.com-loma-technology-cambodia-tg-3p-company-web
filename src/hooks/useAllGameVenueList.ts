import { useGameVenueStore } from '@/store';

export default function useAllGameVenueList() {
    const gameVenueStore = useGameVenueStore();

    const gameVenueList = computed(() => gameVenueStore.getGameVenueList);

    const groupedByCategory = computed(() =>
        gameVenueStore.getGameVenueList.reduce((acc: any[], item: any, index) => {
            const { gameCategoryId, gameCategoryCn } = item;
            let category = acc.find(category => category.key === gameCategoryCn + gameCategoryId);
            if (!category) {
                category = { key: gameCategoryCn + gameCategoryId, label: gameCategoryCn, children: [] };
                acc.push(category);
            }
            item.key = item.id;
            item.label = item.gameVenueNameCn;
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
