import { postquerygameVenuDropDown } from '@/api';

export default function useGameVenueList() {
    const gameVenueList = ref<Request_API.queryGameVenueListRes[]>([]);

    const _postqueryGameVenueList = async () => {
        const { datas } = await postquerygameVenuDropDown({ params: {} });
        gameVenueList.value = datas ? datas : [];
    };

    _postqueryGameVenueList();

    return {
        gameVenueList,
    };
}
