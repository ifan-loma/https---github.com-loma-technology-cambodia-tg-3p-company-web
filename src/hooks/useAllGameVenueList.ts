/*
 * @Author: your name
 * @Date: 2024-07-31 14:39:35
 * @LastEditors: your name
 * @LastEditTime: 2024-08-03 18:58:13
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\hooks\useAllGameVenueList.ts
 */
import { useGameVenueStore } from '@/store';

export default function useAllGameVenueList() {
    const gameVenueStore = useGameVenueStore();

    const gameVenueList = computed(() => gameVenueStore.getGameVenueList);

    const groupedByCategory = computed(() =>
        gameVenueStore.getGameVenueList.reduce((acc: any[], item: any, index) => {
            const { gameCategoryId, gameCategoryCn } = item;
            let category = acc.find(category => category.key === gameCategoryCn + gameCategoryId);
            if (!category) {
                category = { key: gameCategoryCn + gameCategoryId, label: gameCategoryCn, gameCategoryId, children: [] };
                acc.push(category);
            }
            item.key = item.gameVenueId;
            item.label = item.gameVenueNameCn;
            category.children.push(item);
            return acc;
        }, []),
    );
    const gameCategory = computed(() => groupedByCategory.value.map(item => ({ label: item.label, value: item.gameCategoryId })));

    const setGameVenueList = gameVenueStore.setGameVenueList;

    if (!gameVenueStore.getGameVenueList.length) {
        gameVenueStore.setGameVenueList();
    }

    return {
        gameVenueList,
        groupedByCategory,
        gameCategory,
        setGameVenueList,
    };
}
