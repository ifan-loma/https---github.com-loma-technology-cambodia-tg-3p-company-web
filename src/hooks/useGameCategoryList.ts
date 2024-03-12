import { postquerygameCategoryDropDown } from '@/api';

export default function useGameCategoryList() {
    const allGameCategoryList = ref<Request_API.GameCategory[]>([]);

    const _getGameCategoryList = async () => {
        const { datas } = await postquerygameCategoryDropDown({ params: { paramsFlag: 1 } });
        allGameCategoryList.value = datas ? datas : [];
        console.log(allGameCategoryList);
    };

    _getGameCategoryList();

    return {
        allGameCategoryList,
    };
}
