<script lang="ts" setup>
    import { type DataTableColumns } from 'naive-ui';
    import { getfindMerchantCompleteData } from '@/api';

    import { useRoute } from 'vue-router';

    const { t } = useI18n();

    const route = useRoute();
    const merchantDetails = ref<Request_API.MerchantCompleteDataRes>();

    const _getfindMerchantCompleteData = async () => {
        const { datas } = await getfindMerchantCompleteData(Number(route.params.id));
        merchantDetails.value = datas;
    };

    const columns: DataTableColumns<Request_API.loginLogResult> = [
        {
            title: t('登录时间'),
            key: 'gameVenueNameEn',
            align: 'center',
            width: 100,
        },
        {
            title: t('状态'),
            key: 'gameVenueNameEn',
            align: 'center',
            width: 100,
        },
        {
            title: t('IP地址'),
            key: 'gameVenueNameEn',
            align: 'center',
            width: 100,
        },
        {
            title: t('IP归属地'),
            key: 'gameVenueNameEn',
            align: 'center',
            width: 100,
        },
        {
            title: t('登录网址'),
            key: 'gameVenueNameEn',
            align: 'center',
            width: 100,
        },
        {
            title: t('登录终端'),
            key: 'gameVenueNameEn',
            align: 'center',
            width: 100,
        },
        {
            title: t('设备号'),
            key: 'gameVenueNameEn',
            align: 'center',
            width: 100,
        },
        {
            title: t('设备版本'),
            key: 'gameVenueNameEn',
            align: 'center',
            width: 100,
        },
    ];

    _getfindMerchantCompleteData();
</script>

<template>
    <h1 class="text-20 mb-10">{{ $t('登录信息') }}</h1>
    <n-card class="flex-1 p-5 max-w-1360">
        <n-space vertical v-if="merchantDetails">
            <CustomdataTable
                :flex-height="undefined"
                class="w-1200"
                :remote="true"
                :single-line="false"
                :columns="columns"
                :data="merchantDetails.gameVenues || []" />
        </n-space>
        <n-space v-else vertical>
            <n-row class="mb-20">
                <n-col :span="24">
                    <n-skeleton height="500px" width="1200px" :sharp="false" />
                </n-col>
            </n-row>
        </n-space>
    </n-card>
</template>
