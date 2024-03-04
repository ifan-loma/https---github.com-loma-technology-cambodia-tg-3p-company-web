<script lang="tsx">
    export default {
        name: 'gameVenueManagement',
    };
</script>
<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag, type DialogReactive } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { useList, useGameCategoryList, useGameVenueWalletList, usekeepAlive } from '@/hooks';
    import { getGameVenueList } from '@/api';
    import remarkVue from './component/remark.vue';

    const { t } = useI18n();

    const router = useRouter();

    interface Params {
        gameVenueName: string;
    }

    const showCategoryModal = ref(false);

    const params = ref({
        gameVenueName: '',
        pageNum: 1,
        pageSize: 20,
    });

    const {
        range,
        handleupdateRange,
        tableLoading,
        curItemdetail,
        dataList,
        searchLoading,
        resetLoading,
        pagination,
        showModel,
        handleShowModal,
        handleQuery,
        handleReset,
        getData,
    } = useList<Params, Request_API.GameVenue>({
        params,
        queryMethod: getGameVenueList,
    });

    const showGameCategoryModal = () => {
        showCategoryModal.value = true;
    };
    const status = [
        { value: '', label: t('全部') },
        { value: 1, label: t('开启中') },
        { value: 2, label: t('维护中') },
        { value: 2, label: t('已禁用 ') },
    ];
    const terminalList = [
        { value: '', label: t('全部') },
        { value: 1, label: t('PC') },
        { value: 2, label: t('IOS_APP') },
        { value: 2, label: t('IOS_H5') },
        { value: 2, label: t('Android_APP') },
        { value: 2, label: t('Android_H5') },
    ];
    const handleStatus = (row: Request_API.merchantListRes) => {
        if (row.status) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('禁用后，该商户后台无法登录，客户端不可使用(维护状态)'),
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        // await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        // getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        row.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('提示'),
                content: t('Maintaine or enable') + '?',
                positiveText: t('Maintain'),
                negativeText: t('Disable'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        handleShowModal(row);

                        // window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        row.loading = false;
                    }
                },
                onNegativeClick: async () => {
                    dialog.loading = true;
                    try {
                        // call api for disable
                        window.$notification?.success({ title: t('Disable'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        row.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };
    const columns: DataTableColumns<Request_API.GameVenue> = [
        {
            title: t('场馆名称'),
            key: 'gameVenueNameCn',
            width: 200,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('钱包名称'),
            key: 'gameVenueNameEn',
            width: 200,
            align: 'center',
        },

        {
            title: t('显示状态'),
            key: 'status',
            width: 150,
            align: 'center',
            render(row) {
                return row.status === 0 ? (
                    <NTag type="success">{t('启用')}</NTag>
                ) : row.status === 1 ? (
                    <NTag type="warning">{t('维护中')}</NTag>
                ) : (
                    <NTag type="error">{t('下架')}</NTag>
                );
            },
        },
        {
            title: t('PC图标'),
            key: 'gameImgPc',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.gameImgPc}></CustomImage>;
            },
        },
        {
            title: t('移动端图标'),
            key: 'gameImgApp',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.gameImgApp}></CustomImage>;
            },
        },
        {
            title: t('最近操作人'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('最近操作时间'),
            key: 'updatedTime',
            width: 200,
            align: 'center',
        },
        {
            title: t('备注'),
            key: 'remark',
            width: 200,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'status',
            width: 200,
            align: 'center',
            render(row) {
                return row.status === 0 ? (
                    <NTag type="error">{t('禁用')}</NTag>
                ) : row.status === 1 ? (
                    <NTag type="success">{t('修改')}</NTag>
                ) : row.status === 2 ? (
                    <NTag type="error">{t('删除')}</NTag>
                ) : (
                    ''
                );
            },
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('enable/maintain')}
                            icon={
                                row.status === 0
                                    ? 'ant-design:rise-outlined'
                                    : row.status === 1
                                    ? 'ant-design:fall-outlined'
                                    : row.status === 2
                                    ? 'ant-design:edit-outlined'
                                    : ''
                            }
                            type="info"
                            onClick={() => handleStatus(row)}
                            auth="edit"
                        />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('游戏ID')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('游戏名称')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('显示状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" :options="status" />
            </n-form-item>
            <n-form-item :label="$t('场馆')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" :options="[]" />
            </n-form-item>
            <n-form-item :label="$t('支持终端')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" :options="terminalList" />
            </n-form-item>

            <n-button type="primary" v-auth="'query'" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" v-auth="'query'" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable fixedWidth :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <remarkVue v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" :merchantList="merchantList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
