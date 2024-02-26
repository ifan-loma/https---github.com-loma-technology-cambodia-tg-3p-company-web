import clipboard from 'vue-clipboard3';

export default function useClipboard() {
    const { toClipboard } = clipboard();
    const { t } = useI18n();

    const copy = async (text: string, el?: HTMLElement) => {
        const labeltext = t('复制成功');
        await toClipboard(text, el);
        window.$notification?.success({ title: `${labeltext}：${text}`, duration: 1000 });
    };

    return {
        copy,
    };
}
