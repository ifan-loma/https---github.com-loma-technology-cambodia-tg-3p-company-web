<script lang="tsx" setup>
    import { getGameBindList, queryThirdGameProviderList } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useList } from '@/hooks';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { bindModel } from './components';

    defineOptions({
        name: 'gameConfig',
    });

    const { t } = useI18n();
    const bindShow = ref(false);

    const params = ref({});

    const { tableLoading, dataList, getData } = useList({
        params,
        queryMethod: getGameBindList,
    });

    const columns: DataTableColumns = [
        {
            title: t('venue_code'),
            key: 'gameVenueCode',
            align: 'center',
        },
        {
            title: t('game_requirements'),
            key: 'operator',
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center" align="center">
                        <NButton
                            text
                            type={row.id ? 'error' : 'primary'}
                            size="small"
                            loading={row.loading}
                            onClick={() => bindOrUnbindGameHandle(row)}>
                            {{
                                default: () => (row.id === null ? t('add') : t('edit')),
                                icon: () => <TheIcon icon={row.id === null ? 'material-symbols:add-rounded' : 'ant-design:edit-outlined'} />,
                            }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    const propsData = ref<any>({});
    const bindOrUnbindGameHandle = async (row: any) => {
        if (row.id === null) {
            try {
                row.loading = true;
                const { datas } = await queryThirdGameProviderList({
                    params: {
                        gameVenueCode: row.gameVenueCode,
                    },
                });
                if (datas) {
                    propsData.value = {
                        type: 1,
                        id: datas.id,
                        gameVenueCode: row.gameVenueCode,
                        merchantCode: row.merchantCode,
                        currency: datas.currency,
                        json: datas.json,
                    };
                    bindShow.value = true;
                } else {
                    window.$notification?.success({ title: t('no_cof_data_available'), duration: 1000 });
                }
                row.loading = false;
            } finally {
                row.loading = false;
            }
        } else {
            propsData.value = row;
            propsData.value.type = 2;
            bindShow.value = true;
        }
    };
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
        <bindModel v-model:show="bindShow" :propsData="propsData" @getData="getData" />
    </CommonPage>
</template>
