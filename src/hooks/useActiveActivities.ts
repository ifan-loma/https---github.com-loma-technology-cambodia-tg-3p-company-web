import { getactivityActiveList_1 } from '@/api';

export default function useActiveActivities() {
    const activeActivities = ref<any[]>([]);

    const _getactivityActiveListDropDown = async () => {
        const { datas } = await getactivityActiveList_1();

        activeActivities.value = datas.data || [];
    };

    _getactivityActiveListDropDown();

    return {
        activeActivities,
    };
}
