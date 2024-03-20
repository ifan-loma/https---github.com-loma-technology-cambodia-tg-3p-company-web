<script lang="ts" setup>
    import type { FormRules, NDatePicker } from 'naive-ui';
    import { useCustomForm } from '@/hooks';
    import { template } from 'lodash-es';
    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }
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
        activeType: 1,
        status: 1,
    });

    const rangeShowtime = ref<any>();
    const rangeActivityTime = ref<any>();
    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef } = useCustomForm();

    const rules: FormRules = {
        activityName: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'] }],
        detailUrl: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'] }],
        mainTitleCn: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'] }],
    };

    const activityObjects = [
        { value: 0, label: t('全部会员') },
        { value: 1, label: t('名单内会员') },
    ];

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
            rangeShowtime.value = params.value.showDatetimeStart;
            rangeActivityTime.value = params.value.activityTimeStart;
        } else {
            if (params.value.showDatetimeStart !== '' && params.value.showDatetimeEnd !== '') {
                rangeShowtime.value = [params.value.showDatetimeStart.split(' ')[0], params.value.showDatetimeEnd.split(' ')[0]];
            } else {
                rangeShowtime.value = null;
            }
            if (params.value.activityTimeStart !== '' && params.value.activityTimeEnd !== '') {
                rangeActivityTime.value = [params.value.activityTimeStart.split(' ')[0], params.value.activityTimeEnd.split(' ')[0]];
            } else {
                rangeShowtime.value = null;
            }
        }
    };
    generateParams();

    const updateActivityTimeRange = (v: string[] | string) => {
        if (params.value.periodType) {
            params.value.activityTimeStart = v.toString();
        } else {
            params.value.activityTimeStart = v[0] + ' 00:00:00';
            params.value.activityTimeEnd = v[1] + ' 23:59:59';
        }
        updateParentData();
    };
    const updateShowtimeRange = (v: string[] | string) => {
        if (params.value.periodType) {
            params.value.showDatetimeStart = v.toString();
        } else {
            params.value.showDatetimeStart = v[0] + ' 00:00:00';
            params.value.showDatetimeEnd = v[1] + ' 23:59:59';
        }
        updateParentData();
    };

    const status = [
        { value: 1, label: t('开启') },
        { value: 0, label: t('关闭') },
    ];
    const dateDisabled = (ts: number) => {
        const today = new Date().setHours(0, 0, 0, 0);
        const date = new Date(ts).setHours(0, 0, 0, 0);

        return date < today;
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-550">
        <CustomForm ref="formRef" :model="params" :rules="rules">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('活动名称')" :required="true" path="activityName">
                    <n-input v-model:value="params.activityName" :placeholder="$t(' 站点名称')" @update:value="updateParentData" :maxlength="20" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('活动主标题')" :required="true" path="mainTitleCn">
                    <n-input v-model:value="params.mainTitleCn" :placeholder="$t(' 站点名称')" :maxlength="20" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('详情页路由地址')" :required="true" path="detailUrl">
                    <n-input v-model:value="params.detailUrl" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('活动对象')">
                    <n-select :options="activityObjects" v-model:value="params.target" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
                <n-form-item-gi :span="10" :label="$t('活动开关')">
                    <n-select :options="status" v-model:value="params.status" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
            </n-grid>
            <template v-if="params.target">
                <n-grid :cols="24" :x-gap="12">
                    <n-form-item-gi :span="6" :label="$t('活动对象')">
                        <n-button type="warning" class="mx-20">
                            {{ $t('下载模板') }}
                            <template #icon>
                                <TheIcon icon="ant-design:download-outlined" :size="16" />
                            </template>
                        </n-button>
                        <n-button type="warning">
                            {{ $t('批量导入') }}
                            <template #icon>
                                <TheIcon icon="ant-design:upload-outlined" :size="16" />
                            </template>
                        </n-button>
                    </n-form-item-gi>
                </n-grid>
            </template>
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
                    <n-form-item-gi :span="12" :label="$t('展示时间')" :required="true">
                        <n-date-picker
                            :placeholder="$t(' 站点名称')"
                            v-model:formatted-value="rangeShowtime"
                            type="datetime"
                            :is-date-disabled="dateDisabled"
                            @update:formatted-value="updateShowtimeRange" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="12" :label="$t('活动时间')" :required="true">
                        <n-date-picker
                            :placeholder="$t(' 站点名称')"
                            v-model:formatted-value="rangeActivityTime"
                            type="datetime"
                            @update:formatted-value="updateActivityTimeRange" />
                    </n-form-item-gi>
                </template>
                <template v-else>
                    <n-form-item-gi :span="12" :label="$t('展示时间')" :required="true">
                        <n-date-picker
                            v-model:formatted-value="rangeShowtime"
                            type="daterange"
                            value-format="yyyy-MM-dd"
                            @update:formatted-value="updateShowtimeRange" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="12" :label="$t('活动时间')" :required="true">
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
