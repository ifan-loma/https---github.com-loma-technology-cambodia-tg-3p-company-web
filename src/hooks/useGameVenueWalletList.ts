import { getGameVenueWalletList } from '@/api';

export default function useGameVenueWalletList() {
    const gameVenueWalletList = ref<Request_API.GameVenueWallet[]>([]);

    const _getGameCategoryList = async () => {
        const { datas } = await getGameVenueWalletList({ params: {} });
        console.log(datas);
        gameVenueWalletList.value = datas ? datas : [];
    };

    _getGameCategoryList();

    return {
        gameVenueWalletList,
    };
}
