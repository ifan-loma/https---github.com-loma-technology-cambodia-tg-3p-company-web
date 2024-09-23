<script lang="tsx" setup>
    import { queryInviteRecord } from '@/api';
    import { useList } from '@/hooks';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberAccount: '',
        startDate: '',
        endDate: '',
    });

    const { dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleupdateRange, range } = useList({
        params,
        queryMethod: queryInviteRecord,

        rangeOptions: ['startDate', 'endDate'],
    });

    const columns: DataTableColumns = [
        {
            title: t('member_account'),
            key: 'memberAccount',
            align: 'center',
        },
        {
            title: t('Invited_person_account'),
            key: 'inviteeAccount',
            align: 'center',
        },
        {
            title: t('Invitation_time'),
            key: 'inviteTime',
            align: 'center',
        },
        {
            title: t('Award_mount'),
            key: 'amount',
            align: 'center',
        },
    ];
</script>

<template>
    <n-space inline class="mb-10">
        <n-form-item label-placement="left" :show-feedback="false" :label="$t('member_account')">
            <CustomInput v-model:value="params.memberAccount" :placeholder="$t('member_account')" />
        </n-form-item>

        <n-form-item :label="$t('Invitation_time')" label-placement="left" :show-feedback="false">
            <n-date-picker
                v-model:value="range"
                type="datetimerange"
                :default-time="['00:00:00', '23:59:59']"
                :start-placeholder="$t('start_date')"
                :end-placeholder="$t('end_date')"
                @update:formatted-value="handleupdateRange" />
        </n-form-item>
        <n-button type="primary" @click="handleQuery" :loading="searchLoading">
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
    </n-space>
    <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" :flex-height="undefined" />
</template>
