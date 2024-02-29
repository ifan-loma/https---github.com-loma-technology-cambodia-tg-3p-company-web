<script lang="tsx">
    export default {
        name: 'loginLog',
    };
</script>
<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import { useList } from '@/hooks';
    import { getfindAllMerchant } from '@/api';
    import { TheIcon, IconButton } from '@/components/custom/index';

    const { t } = useI18n();
    const router = useRouter();

    const status = [
        { value: '', label: t('全部') },
        { value: 1, label: t('成功') },
        { value: 0, label: t('失败') },
    ];
    const terminalList = [
        { value: '', label: t('全部') },
        { value: 1, label: t('PC') },
        { value: 2, label: t('IOS_APP') },
        { value: 2, label: t('IOS_H5') },
        { value: 2, label: t('Android_APP') },
        { value: 2, label: t('Android_H5') },
    ];
    const params = ref<Request_API.merchantListParams>({
        creationTimeFrom: '',
        creationTimeTo: '',
        status: '',
        searchInput: '',
        searchType: 1,
        page: 1,
        limit: 20,
    });
    const showadd = ref(false);
    const countMerchantMember = ref<Request_API.countMerchantMemberRes>({
        totalMember: 0,
        totalMerchant: 0,
    });

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleupdateRange } = useList<
        Request_API.merchantListParams,
        Request_API.merchantListRes | Request_API.MerchantCompleteDataRes
    >({
        params,
        queryMethod: getfindAllMerchant,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
    });

    const columns: DataTableColumns<Request_API.merchantListRes> = [
        {
            title: t('会员账号'),
            key: 'merchantName',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('会员姓名'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('登录IP'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('IP归属地'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('登录终端'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('终端设备号'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('登录网址'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },

        {
            title: t('登录状态'),
            key: 'status',
            align: 'center',
            width: 150,
            render(row) {
                return row.status === 1 ? (
                    <NTag type="success">{t('新增')}</NTag>
                ) : row.status === 2 ? (
                    <NTag type="info">{t('修改')}</NTag>
                ) : row.operationType === 3 ? (
                    <NTag type="error">{t('删除')}</NTag>
                ) : (
                    ''
                );
            },
        },

        {
            title: t('登录时间'),
            key: 'createdTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('备注'),
            key: 'createdTime',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space vertical class="mb-10">
            <n-space>
                <div class="flex">
                    <span class="color-#767c82 mr-10 f-c-c">
                        <TheIcon icon="ant-design:shop-twotone" class="mr-4" />
                        {{ $t('数据更新时间') }}:
                    </span>
                    <span class="font-bold color-#18A058">
                        <n-number-animation :from="0" :to="countMerchantMember.totalMerchant" />
                    </span>
                </div>
                <div class="flex">
                    <span class="color-#767c82 mr-10 f-c-c">
                        <TheIcon icon="ant-design:user-outlined" class="mr-4" />
                        {{ $t('总登录次数') }}:
                    </span>
                    <span class="font-bold color-#18A058">
                        <n-number-animation :from="0" :to="countMerchantMember.totalMember" />
                    </span>
                </div>
            </n-space>
            <n-space>
                <div class="flex">
                    <span class="color-#767c82 mr-10 f-c-c">
                        <TheIcon icon="ant-design:user-outlined" class="mr-4" />
                        {{ $t('登录成功') }}:
                    </span>
                    <span class="font-bold color-#18A058">
                        <n-number-animation :from="0" :to="countMerchantMember.totalMember" />
                    </span>
                </div>
                <div class="flex">
                    <span class="color-#767c82 mr-10 f-c-c">
                        <TheIcon icon="ant-design:user-outlined" class="mr-4" />
                        {{ $t('登录失败') }}:
                    </span>
                    <span class="font-bold color-#18A058">
                        <n-number-animation :from="0" :to="countMerchantMember.totalMember" />
                    </span>
                </div>
            </n-space>
            <n-space inline>
                <n-form-item :label="$t('登录时间')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="daterange"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>

                <n-form-item :label="$t('会员账号')" label-placement="left" :show-feedback="false">
                    <n-input v-model:value="params.searchInput" />
                </n-form-item>
                <n-form-item :label="$t('IP归属地')" label-placement="left" :show-feedback="false">
                    <n-input v-model:value="params.searchInput" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('注册终端')">
                    <n-select class="w-180" v-model:value="params.searchInput" :options="terminalList" />
                </n-form-item>
                <n-form-item :label="$t('终端设备号')" label-placement="left" :show-feedback="false">
                    <n-input v-model:value="params.searchInput" />
                </n-form-item>
                <n-form-item :label="$t('登录状态')" label-placement="left" :show-feedback="false">
                    <n-input v-model:value="params.searchInput" />
                </n-form-item>

                <n-form-item label-placement="left" :show-feedback="false" :label="$t('商户状态')">
                    <n-select class="w-150" v-model:value="params.status" :options="status" />
                </n-form-item>
                <n-button class="mr-2" type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
                <n-button type="info" @click="showadd = true">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('新增') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"></CustomdataTable>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
