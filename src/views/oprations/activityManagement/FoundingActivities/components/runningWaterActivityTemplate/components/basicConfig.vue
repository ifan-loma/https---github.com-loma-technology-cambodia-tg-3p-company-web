<script lang="ts" setup>
    import type { FormRules, NDatePicker } from 'naive-ui';
    import { useCustomForm } from '@/hooks';
    import { jsonToSheetXlsx } from '@/utils';

    interface Props {
        curItemdetail: any;
        gameVenueList: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }
    const router = useRoute();
    const activityType = ref(Number(router.query.activityType) || '');
    const rangeShowtime = ref<any>();
    const rangeActivityTime = ref<any>();
    const showTime = ref<any>(null);
    const activityTime = ref<any>(null);
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const deviceList = [
        { id: 1, label: t('PC') },
        { id: 2, label: t('App') },
        { id: 3, label: t('H5') },
    ];
    const params = ref({
        activityName: '',
        mainTitleCn: '',
        detailUrl: '',
        target: '',
        periodType: '',
        activityTimeStart: '',
        activityTimeEnd: '',
        showDatetimeStart: '',
        showDatetimeEnd: '',
        activeType: 2,
        status: 1,
        fileKey: '',
        showDevice: [] as any,
        id: null,
    });

    const { formRef, validate } = useCustomForm();
    const selectAll = ref(false);

    const rules: FormRules = {
        activityName: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'] }],
        detailUrl: [{ required: true, message: t('请输入详情页路由地址'), trigger: ['blur', 'input'] }],
        mainTitleCn: [{ required: true, message: t('请输入活动主标题'), trigger: ['blur', 'input'] }],
        showDevice: [{ required: true, message: t('请选择展示设备'), trigger: ['blur', 'input'], type: 'array' }],
        showDatetimeStart: [{ required: true, message: t('请输入展示时间'), trigger: ['blur', 'input'], type: 'date' }],
        activityTimeStart: [{ required: true, message: t('请输入活动时间'), trigger: ['blur', 'input'], type: 'date' }],
    };

    const activityObjects = [
        { value: 0, label: t('全部会员') },
        { value: 1, label: t('名单内会员') },
    ];

    const downloadTemplate = () => {
        jsonToSheetXlsx({
            data: [],
            header: {
                name: t('会员账号（请逐行输入会员账号）'),
            },
            filename: `${t('活动会员模板')}.xlsx`,
            json2sheetOpts: {
                // 指定顺序
                header: ['name'],
            },
        });
    };

    const updateParentData = () => {
        emit('update:data', params.value, 'basic');
    };
    const generateParams = () => {
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail[key];
            }
        }
        if (params.value.periodType) {
            showTime.value = params.value.showDatetimeStart !== '' ? params.value.showDatetimeStart : null;
            activityTime.value = params.value.activityTimeStart !== '' ? params.value.activityTimeStart : null;
            rangeShowtime.value = null;
            rangeActivityTime.value = null;
        } else {
            rangeShowtime.value =
                params.value.showDatetimeStart !== '' && params.value.showDatetimeEnd !== ''
                    ? [params.value.showDatetimeStart.split(' ')[0], params.value.showDatetimeEnd.split(' ')[0]]
                    : null;
            rangeActivityTime.value =
                params.value.activityTimeStart !== '' && params.value.activityTimeEnd !== ''
                    ? [params.value.activityTimeStart.split(' ')[0], params.value.activityTimeEnd.split(' ')[0]]
                    : null;
        }
        params.value.showDevice = params.value.showDevice ? params.value.showDevice.splice(',') : [];
        selectAll.value = params.value.showDevice.length == deviceList.length;
    };

    const updateActivityTimeRange = (v: string[] | string) => {
        params.value.activityTimeStart = v[0] + ' 00:00:00';
        params.value.activityTimeEnd = v[1] + ' 23:59:59';
        updateParentData();
    };
    const updateShowtimeRange = (v: string[] | string) => {
        params.value.showDatetimeStart = v[0] + ' 00:00:00';
        params.value.showDatetimeEnd = v[1] + ' 23:59:59';
        updateParentData();
    };
    const updateActivityTimeRange2 = (v: string) => {
        params.value.activityTimeStart = v;
        updateParentData();
    };
    const updateShowtimeRange2 = (v: string) => {
        params.value.showDatetimeStart = v;
        updateParentData();
    };

    const handleChange = () => {
        selectAll.value = params.value.showDevice.length === deviceList.length;
        updateParentData();
    };
    const toggleAll = () => {
        if (selectAll.value) {
            params.value.showDevice = deviceList.map(venue => venue.id);
        } else {
            params.value.showDevice = [];
        }
        updateParentData();
    };
    defineExpose({
        validate,
    });
    watch(() => props.curItemdetail, generateParams, { immediate: true, deep: true });

    const disablePreviousDate = (ts: number) => {
        return ts < Date.now();
    };
    const resetDate = () => {
        rangeShowtime.value = null;
        rangeActivityTime.value = null;
        showTime.value = null;
        activityTime.value = null;
        params.value.activityTimeStart = '';
        params.value.activityTimeEnd = '';
        params.value.showDatetimeStart = '';
        params.value.showDatetimeEnd = '';
        updateParentData();
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-550">
        <CustomForm ref="formRef" :model="params" :rules="rules">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('活动名称')" :required="true" path="activityName">
                    <n-input v-model:value="params.activityName" @update:value="updateParentData" :maxlength="20" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('活动主标题')" :required="true" path="mainTitleCn">
                    <n-input v-model:value="params.mainTitleCn" :maxlength="20" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('详情页路由地址')" :required="true" path="detailUrl">
                    <n-input v-model:value="params.detailUrl" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('展示设备')" :required="true" path="showDevice">
                    <n-checkbox class="w-150" v-model:checked="selectAll" @update:checked="toggleAll">{{ $t('全选') }}</n-checkbox>
                    <n-checkbox-group v-model:value="params.showDevice" @update:value="handleChange">
                        <n-space>
                            <n-checkbox v-for="item in deviceList" :key="item.label" :value="item.id">
                                {{ item.label }}
                            </n-checkbox>
                        </n-space>
                    </n-checkbox-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('活动对象')">
                    <n-select :options="activityObjects" v-model:value="params.target" />
                </n-form-item-gi>
                <n-form-item-gi :span="10" :label="$t('活动开关')">
                    <n-radio-group v-model:value="params.status">
                        <n-space>
                            <n-radio :value="1">{{ $t('开启') }}</n-radio>
                            <n-radio :value="0">{{ $t('关闭') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" v-show="params.target">
                <n-form-item-gi :span="8" :label="$t('导入名单')">
                    <n-button type="warning" class="mr-20" @click="downloadTemplate">
                        {{ $t('下载模板') }}
                        <template #icon>
                            <TheIcon icon="ant-design:download-outlined" :size="16" />
                        </template>
                    </n-button>
                </n-form-item-gi>
                <n-form-item-gi :span="8">
                    <CustomuploadFile v-model:value="params.fileKey">
                        <template #default>
                            <n-button type="warning">
                                {{ $t('批量导入') }}
                                <template #icon>
                                    <TheIcon icon="ant-design:upload-outlined" :size="16" />
                                </template>
                            </n-button>
                        </template>
                    </CustomuploadFile>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('活动周期')">
                    <n-radio-group v-model:value="params.periodType" @update:value="resetDate">
                        <n-space>
                            <n-radio :value="0">{{ $t('指定时间') }}</n-radio>
                            <n-radio :value="1">{{ $t('永久') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('展示时间')" :required="true" path="showDatetimeStart">
                    <n-date-picker
                        v-if="params.periodType"
                        :is-date-disabled="!activityType ? disablePreviousDate : undefined"
                        v-model:formatted-value="showTime"
                        type="datetime"
                        @update:formatted-value="updateShowtimeRange2" />
                    <n-date-picker
                        v-else
                        v-model:formatted-value="rangeShowtime"
                        :is-date-disabled="!activityType ? disablePreviousDate : undefined"
                        type="daterange"
                        value-format="yyyy-MM-dd"
                        @update:formatted-value="updateShowtimeRange" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('活动时间')" :required="true" path="activityTimeStart">
                    <n-date-picker
                        v-if="params.periodType"
                        v-model:formatted-value="activityTime"
                        :is-date-disabled="!activityType ? disablePreviousDate : undefined"
                        type="datetime"
                        @update:formatted-value="updateActivityTimeRange2" />
                    <n-date-picker
                        v-else
                        v-model:formatted-value="rangeActivityTime"
                        type="daterange"
                        :is-date-disabled="!activityType ? disablePreviousDate : undefined"
                        value-format="yyyy-MM-dd"
                        @update:formatted-value="updateActivityTimeRange" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
