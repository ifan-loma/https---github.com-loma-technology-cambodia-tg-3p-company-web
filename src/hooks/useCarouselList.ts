import { getCarouselArea } from '@/api';

export default function useCarouselList() {
    const crouselList = ref<Request_API.carouselAreaRes[]>([]);

    const _getCarouselArea = async () => {
        const { datas } = await getCarouselArea();
        crouselList.value = datas ? datas.data : [];
    };

    _getCarouselArea();

    return {
        crouselList,
    };
}
