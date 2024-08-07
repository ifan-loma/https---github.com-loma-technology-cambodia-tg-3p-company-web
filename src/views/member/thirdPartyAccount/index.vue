<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 15:48:58
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\member\thirdPartyAccount\index.vue
-->
<script lang="tsx" setup>
    import { queryMemberThirdAccountList } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useGameVenue, useList } from '@/hooks';
    import { useLangStore } from '@/store';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';
    const lang = useLangStore().getLanguage;
    const { gameVenueList } = useGameVenue();
    const { t } = useI18n();

    interface paramsType {
        pageNum: number;
        pageSize: number;
        kkUserName: string;
        providerUserName: string;
        venueCode: string;
    }

    const params = ref<paramsType>({
        pageNum: 1,
        pageSize: 20,
        kkUserName: '', //会员账号 Member username
        providerUserName: '', //三方账号/Member username associated with the third party
        venueCode: '', //场馆code/Member username associated with the third party
    });

    const { tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading, dataList } = useList<
        paramsType,
        Request_API.operationLogResult
    >({
        params,
        isInit: false,
        queryMethod: queryMemberThirdAccountList,
    });

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('会员账号'),
                key: 'kkUserName',
                align: 'center',
            },
            {
                title: t('三方账号'),
                key: 'providerUserName',
                align: 'center',
            },
            {
                title: t('三方游戏商代码'),
                key: 'providerCode',
                align: 'center',
            },
            {
                title: t('商户编码/盘口'),
                key: 'handicap',
                align: 'center',
            },
        ];
    };

    const columns = createColumns();

    const arr = ref([
        {
            label: t('全部'),
            value: '',
        },
    ]);

    const GAMEPLATFORM = computed(() => {
        gameVenueList.value.forEach((item: any) => {
            arr.value.push({
                label: lang === 'zh' ? item.gameVenueNameCn : item.gameVenueNameEn,
                value: item.id,
            });
        });
        return arr.value;
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.kkUserName" :placeholder="$t('会员账号')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.providerUserName" :placeholder="$t('三方账号')" />
            </n-form-item>
            <n-form-item :label="$t('游戏平台')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.venueCode" :options="GAMEPLATFORM" filterable class="w-160" />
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
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
