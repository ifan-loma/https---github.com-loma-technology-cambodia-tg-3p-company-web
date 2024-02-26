import { geteventAcitivity } from '@/api';

export default function useAcitvityList() {
    const acitvitiesList = ref<any[]>([]);

    const _geteventAcitivity = async () => {
        const { datas } = await geteventAcitivity({ params: {} });
        acitvitiesList.value = datas.data || [];
    };

    _geteventAcitivity();

    return {
        acitvitiesList,
    };
}
