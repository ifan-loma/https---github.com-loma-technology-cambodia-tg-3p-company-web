import { getAllGameCategoryList } from '@/api';

export default function useGameCategoryList() {
    const allGameCategoryList = ref<Request_API.GameCategory[]>([]);

    const _getGameCategoryList = async () => {
        const { datas } = await getAllGameCategoryList({ params: {} });
        allGameCategoryList.value = datas ? datas : [];
        console.log(allGameCategoryList);
    };

    _getGameCategoryList();

    return {
        allGameCategoryList,
    };
}
