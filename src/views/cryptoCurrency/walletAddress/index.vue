<script lang="tsx" setup>
    import { getVirtualCoinWalletList } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useList } from '@/hooks';
    import { NAvatar, NButton, NSpace, NSwitch } from 'naive-ui';
    import { addEditModal } from './components';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
    });

    const { showModel, dataList, tableLoading, pagination, curItemdetail, handleMap, handleShowModal, getData } = useList({
        params,
        queryMethod: getVirtualCoinWalletList,
    });

    const columns = [
        {
            title: t('虚拟币名称'),
            key: 'coinName',
            align: 'center',
        },
        {
            title: t('图标'),
            key: 'virtualCoinIcon',
            align: 'center',
            render(row) {
                return <NAvatar src={row.bankIcon} round class="bg-#ffffff" />;
            },
        },
        {
            title: t('状态'),
            key: 'isEnabled',
            align: 'center',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.isEnabled}>{{ checked: () => t('enable'), unchecked: () => t('disable') }}</NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('钱包地址'),
            key: 'walletAddress',
            align: 'center',
        },
        {
            title: t('协议'),
            key: 'protocols',
            align: 'center',
        },
        {
            title: t('remarks_'),
            key: 'remarks',
            align: 'center',
        },
        {
            title: t('更新人'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <NButton text type="info" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit"></TheIcon> }}
                        </NButton>
                        <NButton text type="error" onClick={() => handleMap.delete(row.id)}>
                            {{ default: () => t('delete'), icon: () => <TheIcon icon="ep:delete"></TheIcon> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('新增钱包') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>
