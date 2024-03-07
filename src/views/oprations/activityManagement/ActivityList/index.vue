<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { useList, useMerchantsList } from '@/hooks';
    import { postqueryMerchantWalletPage } from '@/api';
    const router = useRouter();
    const { t } = useI18n();

    const params = ref<Request_API.generalControlWalletParams>({
        pageNum: 1,
        pageSize: 20,
        walletNameZh: '',
    });

    const { dataList, searchLoading, resetLoading, pagination, tableLoading, handleQuery, handleReset, handleShowModal, getData } = useList<
        Request_API.generalControlWalletParams,
        Request_API.generalControlWalletResult
    >({
        params,
        queryMethod: postqueryMerchantWalletPage,
    });

    const { merchantList } = useMerchantsList();

    const columns: DataTableColumns<Request_API.generalControlWalletResult> = [
        {
            title: t('活动名称'),
            key: 'walletNameZh',
            width: 200,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('活动模板'),
            key: 'walletNameEn',
            width: 200,
            align: 'center',
        },
        {
            title: t('活动主标题'),
            key: 'sort',
            width: 150,
            align: 'center',
        },
        {
            title: t('活动对象'),
            key: 'pcGameIconsUrl',
            width: 200,
            align: 'center',
            render(row) {
                return <CustomImage src={row.pcGameIconsUrl}></CustomImage>;
            },
        },
        {
            title: t('活动时间'),
            key: 'createdTime',
            width: 150,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'status',
            width: 150,
            align: 'center',
            render(row) {
                return row.status ? <NTag type="success">{t('启用')}</NTag> : <NTag type="error">{t('下架')}</NTag>;
            },
        },

        {
            title: t('最近操作人'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('最操作时间'),
            key: 'updatedTime',
            width: 200,
            align: 'center',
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
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => handleShowModal(row)}
                            auth="edit"
                        />
                    </NSpace>
                );
            },
        },
    ];

    const status = [
        { value: '', label: t('全部') },
        { value: 1, label: t('成功') },
        { value: 0, label: t('失败') },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('活动名称')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.walletNameZh" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('活动模板')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.onlineStatus" :options="status" />
            </n-form-item>
            <n-form-item :label="$t('活动主标题')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.walletNameZh" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.walletNameZh" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('最近操作人')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.walletNameZh" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('活动支持账户类型')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.onlineStatus" :options="status" />
            </n-form-item>
            <n-form-item :label="$t('活动时效')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.onlineStatus" :options="status" />
            </n-form-item>
            <n-button type="primary" v-auth="'query'" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" v-auth="'query'" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" v-auth="'add'" @click="router.push('./FoundingActivities')">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable fixedWidth :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
