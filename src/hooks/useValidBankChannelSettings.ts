/*
 * @Author: your name
 * @Date: 2024-03-18 15:52:17
 * @LastEditors: your name
 * @LastEditTime: 2024-06-07 10:05:49
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\hooks\useValidBankChannelSettings.ts
 */
import { getValidBankChannelSettings } from '@/api';

export default function useValidBankChannelSettings() {
    const validBankChannelSettings = ref<Request_API.Bank[]>([]);

    const _getValidBankChannelSettings = async () => {
        const { datas } = await getValidBankChannelSettings({ params: {} });
        validBankChannelSettings.value = datas ? datas : [];
    };

    _getValidBankChannelSettings();

    return {
        validBankChannelSettings,
    };
}
