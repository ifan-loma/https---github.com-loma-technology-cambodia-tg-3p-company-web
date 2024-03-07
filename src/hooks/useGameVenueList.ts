import { postfindAllGameVenue } from '@/api';

export default function useGameVenueList() {
    const gameVenueList = ref<Request_API.queryGameVenueListRes[]>([]);

    const _postqueryGameVenueList = async () => {
        const { datas } = await postfindAllGameVenue({ params: {} });
        gameVenueList.value = datas ? datas : [];
    };

    _postqueryGameVenueList();

    return {
        gameVenueList,
    };
}
