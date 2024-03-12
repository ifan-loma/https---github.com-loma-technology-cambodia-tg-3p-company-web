import { postGameVenueWalletList } from '@/api';

export default function useGameVenueWalletList() {
    const gameVenueWalletList = ref<Request_API.GameVenueWallet[]>([]);

    const _getList = async () => {
        const { datas } = await postGameVenueWalletList({ params: { paramsFlag: 1 } });
        console.log(datas);
        gameVenueWalletList.value = datas ? datas : [];
    };

    _getList();

    return {
        gameVenueWalletList,
    };
}
