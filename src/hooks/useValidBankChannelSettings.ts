import { getValidBankChannelSettings } from '@/api';

export default function useValidBankChannelSettings() {
    const validBankChannelSettings = ref<Request_API.Bank[]>([]);

    const _getValidBankChannelSettings = async () => {
        const { datas } = await getValidBankChannelSettings({ params: {} });
        validBankChannelSettings.value = datas ? datas : [];
        console.log(validBankChannelSettings);
    };

    _getValidBankChannelSettings();

    return {
        validBankChannelSettings,
    };
}
