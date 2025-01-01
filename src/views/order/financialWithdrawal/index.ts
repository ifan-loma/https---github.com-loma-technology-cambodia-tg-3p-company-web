import { i18n } from '@/locales';

export const RECHARGEMETHOD = {
    1: i18n.global.t('online'),
    2: i18n.global.t('Offline'),
};

export const ORDERSTATUS = {
    1: i18n.global.t('in_progress'),
    2: i18n.global.t('success'),
    3: i18n.global.t('reject'),
};

export const RECHARGETYPE = {
    0: i18n.global.t('bank_card'),
    1: i18n.global.t('Cryptocurrency'),
};

export const ORDERSTATUSOPTIONS = [
    {
        label: i18n.global.t('all'),
        value: '',
    },
    {
        label: i18n.global.t('in_progress'),
        value: 1,
    },
    {
        label: i18n.global.t('success'),
        value: 2,
    },
    {
        label: i18n.global.t('reject'),
        value: 3,
    },
];
