import { useActivityStore } from '@/store';

export default function useAcitvityList() {
    const activeListStore = useActivityStore();

    const acitvitiesList = computed(() => activeListStore.getactivityActiveList);

    if (!acitvitiesList.value.length) {
        activeListStore.getMerchantMappedActivities();
    }

    return {
        acitvitiesList,
    };
}
