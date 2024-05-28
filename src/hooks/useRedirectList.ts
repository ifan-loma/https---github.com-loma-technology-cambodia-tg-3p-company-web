import { getRedirectListing } from '@/api';

export default function useRedirectList() {
    const redirectList = ref<Request_API.redirectListRes[]>([]);

    const _getRedirectListing = async () => {
        const { datas } = await getRedirectListing();
        redirectList.value = datas ? datas : [];
    };

    _getRedirectListing();

    return {
        redirectList,
    };
}
