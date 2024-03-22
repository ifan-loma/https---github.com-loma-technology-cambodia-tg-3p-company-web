import { postactivityActiveList } from '@/api';

export default function useActiveActivities() {
    const activeActivities = ref<any[]>([]);

    const _getactivityActiveListDropDown = async () => {
        const { datas } = await postactivityActiveList();

        activeActivities.value = datas.activityList || [];
    };

    _getactivityActiveListDropDown();

    return {
        activeActivities,
    };
}
