export default function useConstants() {
    const { t } = useI18n();
    const GAME_VENUE_STATUS = {
        0: t('启用'),
        1: t('维护'),
        2: t('下架'),
    };

    return {
        GAME_VENUE_STATUS,
    };
}
