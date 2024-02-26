<script lang="ts" setup>
    import { type DataTableColumns } from 'naive-ui';
    import { getToday } from '@/utils';
    import { useCustomModal, useList } from '@/hooks';
    import { postverificationCodes } from '@/api';

    interface Props {
        show: boolean;
        id: number;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        merchantId: '',
        phoneNumber: '',
        smsSentStartTime: getToday().startDate,
        smsSentEndTime: getToday().endDate,
    });

    const { t } = useI18n();

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, getData, handleQuery, handleReset, handleupdateRange } = useList<
        any,
        Request_API.viewLanguageMappingRes
    >({
        params,
        queryMethod: postverificationCodes,
        rangeOptions: ['smsSentStartTime', 'smsSentEndTime'],
        isInit: false,
    });

    const columns: DataTableColumns<Request_API.verificationCodeResult> = [
        {
            title: t('短信渠道'),
            key: 'smsChannelName',
            align: 'center',
            width: 200,
        },
        {
            title: t('手机号码'),
            key: 'phoneNumber',
            align: 'center',
            width: 200,
        },
        {
            title: t('内容'),
            key: 'content',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('发送时间'),
            key: 'createdTime',
            align: 'center',
            width: 200,
        },
    ];
    const { modalLoading, showModal } = useCustomModal(props, emit, {
        id: 'merchantId',
    });

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    const _handleReset = () => {
        handleReset('', params.value);
        initRange();
    };

    const handleInit = () => {
        params.value.merchantId = props.id;
        initRange();
        getData();
    };

    const close = () => {
        dataList.value = [];
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        class="w-1200"
        :title="$t('验证码查看')"
        :loading="modalLoading"
        :handleInit="handleInit"
        :on-after-leave="close"
        :hidenfooter="true">
        <n-space class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('手机号码')">
                <n-input class="w-180" v-model:value="params.phoneNumber" />
            </n-form-item>
            <n-form-item :label="$t('发送时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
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
        <CustomdataTable
            :flex-height="undefined"
            :max-height="550"
            :min-height="550"
            :remote="true"
            :single-line="false"
            :columns="columns"
            :data="dataList"
            :pagination="pagination"
            :loading="tableLoading" />
    </CustomModal>
</template>
