<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 16:07:36
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\member\thirdPartyAccount\index.vue
-->
<script lang="tsx" setup>
    import { getfindAllGameVenue, queryMemberThirdAccountList } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { useLangStore } from '@/store';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';
    const lang = useLangStore().getLanguage;
    const { t } = useI18n();

    interface paramsType {
        pageNum: number;
        pageSize: number;
        kkUserName: string;
        providerUserName: string;
        gameVenueCode: string;
        merchantId: string | number;
    }

    const params = ref<paramsType>({
        pageNum: 1,
        pageSize: 20,
        kkUserName: '', //会员用户名/Member username
        providerUserName: '', //与第三方相关的会员用户名/Member username associated with the third partyy
        gameVenueCode: '', //场馆code/Member username associated with the third party
        merchantId: '', //商户id merchant id
    });

    const { tableLoading, pagination, searchLoading, handleQuery, dataList, getData } = useList<paramsType, Request_API.operationLogResult>({
        params,
        isInit: false,
        queryMethod: queryMemberThirdAccountList,
    });

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('member_username'),
                key: 'kkUserName',
                align: 'center',
            },
            {
                title: t('third_party'),
                key: 'providerUserName',
                align: 'center',
            },
            {
                title: t('third_party_game'),
                key: 'providerCode',
                align: 'center',
            },
            {
                title: t('merchant_code/market'),
                key: 'handicap',
                align: 'center',
            },
        ];
    };

    const columns = createColumns();

    const gameVenueOptions = ref<any[]>([]);
    const getGameList = async () => {
        gameVenueOptions.value = [];
        try {
            const { datas } = await getfindAllGameVenue({ params: { fixedParams: 1 } });
            datas.forEach((item: any) => {
                gameVenueOptions.value.push({
                    label: lang === 'zh' ? item.gameVenueNameCn : item.gameVenueNameEn,
                    value: item.gameVenueCode,
                });
            });
            params.value.gameVenueCode = gameVenueOptions.value.length && gameVenueOptions.value[0].value;
            getData();
        } catch (err) {
            console.error(err);
        }
    };

    const resetLoading = ref(false);
    const _handleReset = async () => {
        resetLoading.value = true;
        dataList.value = [];
        params.value.kkUserName = '';
        params.value.providerUserName = '';
        params.value.gameVenueCode = gameVenueOptions.value.length && gameVenueOptions.value[0].value;
        try {
            await getData();
        } finally {
            resetLoading.value = false;
        }
    };
    onMounted(() => {
        getGameList();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('member_username')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.kkUserName" :placeholder="$t('member_username')" />
            </n-form-item>
            <n-form-item :label="$t('third_party')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.providerUserName" :placeholder="$t('third_party')" />
            </n-form-item>
            <n-form-item :label="$t('gaming_platform')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.gameVenueCode" :options="gameVenueOptions" filterable class="w-160" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
