/*
 * @Author: your name
 * @Date: 2024-04-02 16:14:52
 * @LastEditors: your name
 * @LastEditTime: 2024-04-04 15:41:23
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\withdrawalsManagement\WithdrawalsFromBankCards\status\index.ts
 */

import { i18n } from '@/locales';

const { t } = i18n.global as any;
export const REVIEWSTATUS = reactive([
    {
        label: t('全部'),
        value: '',
    },
    {
        label: t('待审核'),
        value: 5,
    },
    {
        label: t('审核通过'),
        value: 2,
    },
    {
        label: t('审核拒绝'),
        value: 3,
    },
]);

export const ORDERSTATUS = reactive([
    {
        label: t('全部'),
        value: '',
    },
    {
        label: t('待出款'),
        value: 1,
    },
    {
        label: t('已出款'),
        value: 2,
    },
    {
        label: t('出款失败'),
        value: 3,
    },
]);

export const LOCKORDERSTATUS = reactive([
    {
        label: t('全部'),
        value: '',
    },
    {
        label: t('已锁单'),
        value: 4,
    },
    {
        label: t('未锁单'),
        value: 1,
    },
]);

export const TIMEOPTIONS = ref([
    {
        label: t('不刷新'),
        value: '',
    },
    {
        label: t('30秒'),
        value: 1,
    },
    {
        label: t('60秒'),
        value: 2,
    },
    {
        label: t('90秒'),
        value: 3,
    },
]);

export const TRANSACTIONTYPE = reactive({
    1: t('银行卡提现'),
    2: t('虚拟币提现'),
    3: t('HUIONE提现'),
    4: t('押金本金提现'),
});
