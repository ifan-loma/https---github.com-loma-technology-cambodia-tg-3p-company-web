<script lang="ts" setup>
    import type { FormRules, NDatePicker } from 'naive-ui';
    import { useCustomForm } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }
    const rangeShowtime = ref<any>('');
    const rangeActivityTime = ref<any>('');
    const rangeShowtime2 = ref<any>(null);
    const rangeActivityTime2 = ref<any>(null);
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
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
        activeType: 4,
        status: 1,
    });

    const { formRef, validate } = useCustomForm();

    const rules: FormRules = {
        activityName: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'] }],
        detailUrl: [{ required: true, message: t('请输入详情页路由地址'), trigger: ['blur', 'input'] }],
        mainTitleCn: [{ required: true, message: t('请输入活动主标题'), trigger: ['blur', 'input'] }],
        showDatetimeStart: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'], type: 'date' }],
        activityTimeStart: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'], type: 'date' }],
    };

    const activityObjects = [
        { value: 0, label: t('全部会员') },
        { value: 1, label: t('名单内会员') },
    ];

    const updateParentData = () => {
        emit('update:data', params.value, 'basic');
    };

    // const generateParams = () => {
    //     console.log('  props.curItemdetail.', props.curItemdetail);
    //     console.log(' rangeShowtime', rangeShowtime.value);
    //     if (props) {
    //         for (const key in params.value) {
    //             params.value[key] = props.curItemdetail[key];
    //         }
    //     }
    //     if (props.curItemdetail.periodType && props.curItemdetail.periodType) {
    //         console.log('if block', params.value);

    //         rangeShowtime2.value = params.value.showDatetimeStart !== '' ? params.value.showDatetimeStart : null;
    //         rangeActivityTime2.value = params.value.activityTimeStart !== '' ? params.value.activityTimeStart : null;
    //         rangeShowtime.value = null;
    //         rangeActivityTime.value = null;
    //     } else {
    //         console.log('else block', params.value);
    //         rangeShowtime.value =
    //             params.value.showDatetimeStart !== '' && params.value.showDatetimeEnd !== ''
    //                 ? [params.value.showDatetimeStart.split(' ')[0], params.value.showDatetimeEnd.split(' ')[0]]
    //                 : null;
    //         rangeActivityTime.value =
    //             params.value.activityTimeStart !== '' && params.value.activityTimeEnd !== ''
    //                 ? [params.value.activityTimeStart.split(' ')[0], params.value.activityTimeEnd.split(' ')[0]]
    //                 : null;
    //     }
    // };
    const generateParams = () => {
        console.log('props.curItemdetail:', props.curItemdetail);
        console.log('rangeShowtime:', rangeShowtime.value);
        console.log('rangeActivityTime:', rangeActivityTime.value);

        if (props && props.curItemdetail) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail[key];
            }
        }

        if (params.value.periodType) {
            console.log('Entering if block');
            rangeShowtime2.value = params.value.showDatetimeStart !== '' ? params.value.showDatetimeStart : null;
            rangeActivityTime2.value = params.value.activityTimeStart !== '' ? params.value.activityTimeStart : null;
            rangeShowtime.value = null;
            rangeActivityTime.value = null;
        } else {
            console.log('Entering else block');
            rangeShowtime.value =
                params.value.showDatetimeStart !== '' && params.value.showDatetimeEnd !== ''
                    ? [params.value.showDatetimeStart.split(' ')[0], params.value.showDatetimeEnd.split(' ')[0]]
                    : null;
            console.log(' rangeShowtime.value333 ', rangeShowtime.value);
            rangeActivityTime.value =
                params.value.activityTimeStart !== '' && params.value.activityTimeEnd !== ''
                    ? [params.value.activityTimeStart.split(' ')[0], params.value.activityTimeEnd.split(' ')[0]]
                    : null;
        }

        console.log('Updated rangeShowtime:', rangeShowtime.value);
        console.log('Updated rangeActivityTime:', rangeActivityTime.value);
    };
    const updateActivityTimeRange = (v: string[] | string) => {
        params.value.activityTimeStart = cloneDeep(v[0]) + ' 00:00:00';
        params.value.activityTimeEnd = cloneDeep(v[1]) + ' 23:59:59';
        updateParentData();
    };
    const updateShowtimeRange = (v: string[] | string) => {
        params.value.showDatetimeStart = cloneDeep(v[0]) + ' 00:00:00';
        params.value.showDatetimeEnd = cloneDeep(v[1]) + ' 23:59:59';
        updateParentData();
    };
    const updateActivityTimeRange2 = (v: string[] | string) => {
        params.value.activityTimeStart = cloneDeep(v);
        updateParentData();
    };
    const updateShowtimeRange2 = (v: string[] | string) => {
        params.value.showDatetimeStart = cloneDeep(v);
        updateParentData();
    };

    defineExpose({
        validate,
    });

    watch(() => props.curItemdetail, generateParams, { immediate: true, deep: true });
    watch(
        () => params.value.periodType,
        () => {
            console.log('Period type changed');
            resetDate(); // Reset date pickers
        },
    );

    const resetDate = () => {
        rangeShowtime.value = null;
        rangeActivityTime.value = null;
        rangeShowtime2.value = null;
        rangeActivityTime2.value = null;
        params.value.activityTimeStart = '';
        params.value.activityTimeEnd = '';
        params.value.showDatetimeStart = '';
        params.value.showDatetimeEnd = '';
        console.log(' rangeShowtime', rangeShowtime.value);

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
                <n-form-item-gi :span="10" :label="$t('活动对象')">
                    <n-button type="warning" class="mr-20" @click="downloadTemplate">
                        {{ $t('下载模板') }}
                        <template #icon>
                            <TheIcon icon="ant-design:download-outlined" :size="16" />
                        </template>
                    </n-button>
                </n-form-item-gi>
                <n-form-item-gi :span="10">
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
                    <n-radio-group v-model:value="params.periodType">
                        <n-space>
                            <n-radio :value="0">{{ $t('指定时间') }}</n-radio>
                            <n-radio :value="1">{{ $t('永久') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <template v-if="params.periodType">
                    <n-form-item-gi :span="12" :label="$t('展示时间')" :required="true" path="showDatetimeStart">
                        <n-date-picker v-model:formatted-value="rangeShowtime2" type="datetime" @update:formatted-value="updateShowtimeRange2" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="12" :label="$t('活动时间')" :required="true" path="activityTimeStart">
                        <n-date-picker
                            v-model:formatted-value="rangeActivityTime2"
                            type="datetime"
                            @update:formatted-value="updateActivityTimeRange2" />
                    </n-form-item-gi>
                </template>
                <template v-else>
                    <n-form-item-gi :span="12" :label="$t('展示时间')" :required="true" path="showDatetimeStart">
                        <n-date-picker
                            v-model:formatted-value="rangeShowtime"
                            type="daterange"
                            value-format="yyyy-MM-dd"
                            @update:formatted-value="updateShowtimeRange" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="12" :label="$t('活动时间')" :required="true" path="activityTimeStart">
                        <n-date-picker
                            v-model:formatted-value="rangeActivityTime"
                            type="daterange"
                            value-format="yyyy-MM-dd"
                            @update:formatted-value="updateActivityTimeRange" />
                    </n-form-item-gi>
                </template>
            </n-grid>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
