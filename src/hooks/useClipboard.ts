/*
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-04-09 09:14:03
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\hooks\useClipboard.ts
 */
import clipboard from 'vue-clipboard3';

export default function useClipboard() {
    const { toClipboard } = clipboard();
    const { t } = useI18n();

    const copy = async (text: string, el?: HTMLElement) => {
        const labeltext = t('copy_successful');
        await toClipboard(text, el);
        window.$notification?.success({ title: `${labeltext}：${text}`, duration: 1000 });
    };

    return {
        copy,
    };
}
