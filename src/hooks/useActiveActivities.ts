import { postactivityActiveList } from '@/api';

export default function useActiveActivities() {
    const activeActivities = ref<any[]>([]);

    const _getactivityActiveListDropDown = async () => {
        const { datas } = await postactivityActiveList();
        console.log('datas.data[0]', datas.data[0].activityList);
        activeActivities.value = datas.data[0].activityList || [];
    };

    _getactivityActiveListDropDown();

    return {
        activeActivities,
    };
}
