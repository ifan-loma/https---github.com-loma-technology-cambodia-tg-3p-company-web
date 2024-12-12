<script lang="tsx" setup>
    import { deletePromotionalLink, queryPromotionLinkList } from '@/api';
import { TheIcon } from '@/components/custom';
import { useClipboard, useList } from '@/hooks';
import { useQRCode } from '@vueuse/integrations/useQRCode';
import { DataTableColumns, NButton, NImage, NSpace } from 'naive-ui';
import createInviteLink from './createInviteLink/index.vue';

    defineOptions({
        name: 'promotion',
    });
    const { t } = useI18n();
    const { copy } = useClipboard();
    const params = ref({
        pageSize: 20,
        pageNum: 1,
        inviteLink: '', //邀请链接
        code: '', //邀请码
    });
    const { tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, dataList, getData } = useList<any, any>({
        params,
        queryMethod: queryPromotionLinkList,
    });

    watch(dataList, newValue => {
        newValue.forEach(item => {
            item.url = useQRCode(`${item.inviteLink}/?code=${item.code}`, {
                errorCorrectionLevel: 'H',
                margin: 2,
            });
        });
    });
    const createColumns = (): DataTableColumns<any> => {
        return [
            {
                title: t('promotion_qr'),
                key: 'url',
                align: 'center',
                render(row: any) {
                    return <NImage src={row.url} width={100} height={100} />;
                },
            },
            {
                title: t('promotion_link'),
                key: 'inviteLink',
                align: 'center',
                render(row: any) {
                    return (
                        <NSpace items="center" justify="center">
                            <span>{{ default: () => `${row.inviteLink}/?code=${row.code}` }}</span>
                            <NButton
                                text
                                onClick={() => {
                                    copy(`${row.inviteLink}/?code=${row.code}`);
                                }}>
                                {{ default: () => t('copy'), icon: () => <TheIcon icon="ant-design:copy-outlined"></TheIcon> }}
                            </NButton>
                        </NSpace>
                    );
                },
            },
            {
                title: t('operation'),
                key: 'operate',
                align: 'center',
                render(row: any) {
                    return (
                        <NSpace justify="center">
                            <NButton
                                type="error"
                                onClick={() => {
                                    deleteLink(row);
                                }}>
                                {{ default: () => t('delete'), icon: () => <TheIcon icon="ant-design:delete-outlined"></TheIcon> }}
                            </NButton>
                        </NSpace>
                    );
                },
            },
        ];
    };

    const columns = createColumns();

    const createInviteLinkShow = ref(false);

    const deleteLink = async (row: any) => {
        const d = window.$dialog?.error({
            title: t('tip'),
            content: t('this_operation_will_permanently'),
            positiveText: t('confirm'),
            negativeText: t('cancel'),
            maskClosable: false,
            onPositiveClick: async () => {
                d!.loading = true;
                try {
                    await deletePromotionalLink(row.id);
                    window.$message?.success(t('deletion_successful'));
                    getData();
                } finally {
                    d!.loading = false;
                }
            },
            onNegativeClick: () => {},
        });
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-form inline :model="params">
            <n-form-item :label="$t('promotion_link')" path="inviteLink" label-placement="left">
                <n-input v-model:value="params.inviteLink" />
            </n-form-item>
            <n-form-item :label="$t('promotion_code')" path="code" label-placement="left">
                <n-input v-model:value="params.code" />
            </n-form-item>
            <n-space>
                <n-button type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" :size="16" />
                    </template>
                    {{ $t('query') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" :size="16" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
                <n-button type="primary" @click="createInviteLinkShow = true">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-outlined" :size="16" />
                    </template>
                    {{ $t('add_new_promotion') }}
                </n-button>
            </n-space>
        </n-form>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="true"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />

        <createInviteLink v-model:show="createInviteLinkShow" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
