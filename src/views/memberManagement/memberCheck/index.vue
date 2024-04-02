<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-30 18:54:01
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberCheck\index.vue
-->
<script lang="tsx" setup>
    import { memberCheckSelectMemberCheckPage } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<Request_API.memberCheckParams>({
        pageNum: 1,
        pageSize: 20,
        checkType: 1, //反查类型(1-ip 2-bankCard)
        checkValue: '', //反查值
    });

    const { tableLoading, pagination, searchLoading, handleQuery, resetLoading, dataList, handleReset, getData } = useList<
        Request_API.memberCheckParams,
        any
    >({
        params,
        queryMethod: memberCheckSelectMemberCheckPage,
    });

    const createIpColumns = (): DataTableColumns<Request_API.memberIpCheckRes> => {
        return [
            { title: t('会员账号'), key: 'memberAccount', align: 'center', width: 150, fixed: 'left' },
            { title: t('使用行为'), key: 'usedType', align: 'center', width: 150 },
            { title: t('来源'), key: 'dataSource', align: 'center', width: 150 },
            { title: t('会员注册时间'), key: 'registerTime', align: 'center', width: 200 },
            {
                title: t('是否首次使用'),
                key: 'firstUsed',
                align: 'center',
                width: 100,
                render(row: any) {
                    return row.firstUsed === 1 ? (
                        <span style={{ color: '#007200' }}>{t('是')}</span>
                    ) : (
                        <span style={{ color: 'red' }}>{t('否')}</span>
                    );
                },
            },
            { title: t('IP地址'), key: 'ip', align: 'center', width: 200 },
            { title: t('地址'), key: 'ipAddress', align: 'center', width: 200, fixed: 'right' },
        ];
    };

    const createBankCardColumns = (): DataTableColumns<Request_API.memberBankCardCheckRes> => {
        return [
            { title: t('会员账号'), key: 'memberAccount', align: 'center', fixed: 'left' },
            { title: t('持卡人姓名'), key: 'cardHolderName', align: 'center' },
            { title: t('银行卡号'), key: 'bankCardNo', align: 'center' },
            { title: t('银行名称'), key: 'bankName', align: 'center' },
            {
                title: t('默认卡片'),
                key: 'defaultCardType',
                align: 'center',
                fixed: 'right',
                render(row: any) {
                    return row.defaultCardType === 1 ? t('是') : t('否');
                },
            },
        ];
    };

    const ipColumns = createIpColumns();
    const bankCardColumns = createBankCardColumns();

    //反查类型
    const BACKCHECKTYPE = [
        {
            label: t('IP地址'),
            value: 1,
        },
        {
            label: t('银行卡号'),
            value: 2,
        },
    ];

    const selectChangehandle = (val: any) => {
        console.log(val);
        params.value.checkType = val;
        params.value.checkValue = '';
        dataList.value = [];
        getData();
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-input-group>
                    <n-select
                        :placeholder="$t('请选择反查类型')"
                        v-model:value="params.checkType"
                        :on-update:value="selectChangehandle"
                        :options="BACKCHECKTYPE"
                        class="w-140" />
                    <n-input
                        v-model:value="params.checkValue"
                        :placeholder="params.checkType === 1 ? $t('请输入IP') : $t('请输入银行卡号')"
                        class="!w-260" />
                </n-input-group>
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable
            v-if="params.checkType === 1"
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="ipColumns"
            :data="dataList"
            :remote="true" />
        <CustomdataTable
            v-else
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="bankCardColumns"
            :data="dataList"
            :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
