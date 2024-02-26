import { postqueryGameVenueList } from '@/api';

export default function useGameVenueList() {
    const gameVenueList = ref<Request_API.queryGameVenueListRes[]>([]);

    const _postqueryGameVenueList = async () => {
        const { datas } = await postqueryGameVenueList({ params: {} });
        gameVenueList.value = datas.data || [];
    };

    _postqueryGameVenueList();

    return {
        gameVenueList,
    };
}
