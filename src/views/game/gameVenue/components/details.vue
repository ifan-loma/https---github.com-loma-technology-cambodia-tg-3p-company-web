<script lang="tsx" setup>
    import { queryGameClassificationList, queryGameListPage } from '@/api';
    import { DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import { CustomImage } from '~/src/components/custom';
    import TheIcon from '~/src/components/custom/TheIcon.vue';
    import { useList } from '~/src/hooks';

    const { t } = useI18n();
    const props = defineProps<{
        show: boolean;
        gameVenueCode: string;
    }>();

    const emit = defineEmits<{
        (e: 'close'): void;
    }>();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        gameName: '',
        gameVenueCode: '',
        gameTypes: [],
        gameEnable: 0,
    });

    const gameShow = ref(false);
    const gameTypes = ref<any>('');

    //关闭弹窗
    const closeHandle = () => {
        emit('close');
    };

    const { tableLoading, dataList, pagination, handleQuery, getData, resetLoading } = useList({
        params,
        queryMethod: queryGameListPage,
    });
    const columns: DataTableColumns = [
        {
            title: t('排序'),
            key: 'gameSort',
            align: 'center',
            render(row: any) {
                return row.gameSort;
            },
        },
        {
            title: t('中文名称'),
            key: 'gameNameCn',
            align: 'center',
        },
        {
            title: t('英文名称'),
            key: 'gameNameEn',
            align: 'center',
        },

        {
            title: t('游戏分类'),
            key: 'gameTypeName',
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'gameEnable',
            align: 'center',
            render(row) {
                return row.gameEnable === 0 ? (
                    <NTag round type="success">
                        {t('启用')}
                    </NTag>
                ) : row.gameEnable === 1 ? (
                    <NTag round type="warning">
                        {t('维护')}
                    </NTag>
                ) : (
                    <NTag round type="error">
                        {t('下架')}
                    </NTag>
                );
            },
        },
        {
            title: t('中文图标'),
            key: 'gameIconCn',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.gameIconCn as string} width="40" height="40" class="border-rd-50%"></CustomImage>;
            },
        },
        {
            title: t('英文图标'),
            key: 'gameIconEn',
            align: 'center',
            render(row) {
                return <CustomImage src={row.gameIconEn as string} width="40" height="40" class="border-rd-50%"></CustomImage>;
            },
        },
        // {
        //     title: t('操作'),
        //     key: 'index',
        //     align: 'center',
        //     fixed: 'right',
        //     render(row) {
        //         function handleShowModal(row: InternalRowData) {
        //             throw new Error('Function not implemented.');
        //         }
        //         return (
        //             <NButton size="small" type="primary" onClick={() => handleShowModal(row)}>
        //                 {{ default: () => t('编辑'), icon: () => <TheIcon icon="ant-design:edit-outlined" /> }}
        //             </NButton>
        //         );
        //     },
        // },
    ];

    //游戏分类
    const gameClassificationList = ref<any[]>([]);
    const getGameClassificationList = async () => {
        try {
            gameClassificationList.value = [];
            const { datas } = await queryGameClassificationList({
                params: {
                    gameVenueCode: params.value.gameVenueCode,
                },
            });
            datas &&
                datas.forEach((item: any) => {
                    gameClassificationList.value.push({
                        gameType: item.gameType.toString(),
                        gameTypeName: item.gameTypeName,
                    });
                });
            gameClassificationList.value.unshift({
                gameType: '',
                gameTypeName: t('全部'),
            });
        } catch (err) {
            console.error(err);
        }
    };

    //搜索
    const _handleQuery = () => {
        params.value.gameTypes = gameTypes.value ? gameTypes.value.split(',') : undefined;
        handleQuery();
    };

    //重置
    const _handleReset = () => {
        gameTypes.value = '';
        params.value.gameTypes = [];
        params.value.gameName = '';
        getData();
    };

    watch(
        () => props.gameVenueCode,
        o => {
            if (o) {
                dataList.value = [];
                params.value.gameVenueCode = props.gameVenueCode;
                gameShow.value = props.show;
                getGameClassificationList();
                getData();
            }
        },
    );
</script>
<template>
    <n-drawer v-model:show="gameShow" width="80%" placement="right" @update-show="closeHandle">
        <n-drawer-content title="详情" closable>
            <n-space inline class="mb-10">
                <n-form-item :label="$t('游戏名称')" label-placement="left" :show-feedback="false">
                    <CustomInput type="text" v-model:value="params.gameName" :placeholder="$t('请输入')" />
                </n-form-item>
                <n-form-item :label="$t('游戏分类')" label-placement="left" :show-feedback="false">
                    <n-select
                        v-model:value="gameTypes"
                        :options="gameClassificationList"
                        label-field="gameTypeName"
                        value-field="gameType"
                        class="min-w-160"></n-select>
                </n-form-item>
                <n-button type="success" @click="_handleQuery">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
            </n-space>
            <CustomdataTable :loading="tableLoading" :columns="columns" class="h-90%" :data="dataList" :pagination="pagination" />
        </n-drawer-content>
    </n-drawer>
</template>
