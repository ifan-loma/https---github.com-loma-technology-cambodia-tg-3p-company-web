import { getactivityActiveList } from '@/api';

export default function useActiveActivities() {
    const activeActivities = ref<any[]>([]);

    const _getactivityActiveListDropDown = async () => {
        const { datas } = await getactivityActiveList();
        console.log('datasss', datas);
        activeActivities.value = datas.data || [];
    };

    _getactivityActiveListDropDown;

    return {
        activeActivities,
    };
}
