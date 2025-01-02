import { i18n } from '@/locales';

export const RECHARGEMETHOD = {
    1: i18n.global.t('online'),
    2: i18n.global.t('Offline'),
};

export const ORDERSTATUS = {
    2: i18n.global.t('pending_withdrawal'),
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
        label: i18n.global.t('pending_withdrawal'),
        value: '2',
    },
];
