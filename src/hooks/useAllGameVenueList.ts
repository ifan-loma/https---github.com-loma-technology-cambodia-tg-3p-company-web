import { postfindAllGameVenue } from '@/api';

export default function useAllGameVenueList() {
    const gameVenueList = ref<Request_API.GameVenue[]>([]);

    const _getGameVenueList = async () => {
        const { datas } = await getfindAllGameVenue({ params: { fixedParams: 1 } });
        gameVenueList.value = datas ? datas : [];
        // gameVenueList.value = [
        //     { id: 1, merchantCode: '', gameVenueNameCn: 'Venue1' },
        //     {
        //         id: 2,
        //         merchantCode: '',
        //         gameVenueNameCn: 'Venue2',
        //     },
        // ];
    };

    _getGameVenueList();

    return {
        gameVenueList,
    };
}
