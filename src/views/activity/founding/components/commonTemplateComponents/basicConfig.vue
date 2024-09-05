<script lang="ts" setup>
    import { useCustomForm } from '@/hooks';
    import { jsonToSheetXlsx } from '@/utils';
    import { type FormRules, type NDatePicker } from 'naive-ui';
    import { queryLangeageList } from '~/src/api';
    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const languageList = ref<any[]>([]);

    const props = withDefaults(defineProps<Props>(), {
        curItemdetail: () => ({}),
        show: false,
    });

    const rangeShowtime = ref<any>();
    const rangeActivityTime = ref<any>();
    const showTime = ref<any>(null);
    const activityTime = ref<any>(null);
    const { t } = useI18n();
    const selectAll = ref(false);

    const emit = defineEmits<Emits>();

    const deviceList = [
        { id: 1, label: 'PC' },
        { id: 2, label: 'App' },
        { id: 3, label: 'H5' },
    ];

    const params = ref({
        activityNumber: '',
        activityNames: [] as any,
        mainTitleCns: [] as any,
        detailUrl: '',
        target: 0,
        periodType: 0,
        activityTimeStart: '',
        activityTimeEnd: '',
        showDatetimeStart: '',
        showDatetimeEnd: '',
        activeType: '',
        status: 1,
        id: null,
        fileKey: '',
        showDevice: [] as any,
    });

    const { formRef, validate } = useCustomForm();
    const rules = computed<FormRules>(() => {
        return {
            detailUrl: [{ required: true, message: t('请输入详情页路由地址'), trigger: ['blur', 'input'] }],
            mainTitleCn: [{ required: true, message: t('请输入活动主标题'), trigger: ['blur', 'input'] }],
            showDatetimeStart: [{ required: true, message: t('请输入展示时间'), trigger: ['blur', 'input'], type: 'date' }],
            activityTimeStart: [{ required: true, message: t('请输入活动时间'), trigger: ['blur', 'input'], type: 'date' }],
            fileKey: [{ required: params.value.target ? true : false, message: t('请上传excel文件'), trigger: ['blur', 'input'] }],
        };
    });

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
            filename: `${t('活动会员模板')}`,
            json2sheetOpts: {
                header: ['name'],
            },
        });
    };

    const updateParentData = () => {
        emit('update:data', params.value, 'basic');
    };

    const updateActivityTimeRange = (v: string[] | string) => {
        params.value.activityTimeStart = v[0];
        params.value.activityTimeEnd = v[1];
    };
    const updateShowtimeRange = (v: string[] | string) => {
        params.value.showDatetimeStart = v[0];
        params.value.showDatetimeEnd = v[1];
    };
    const updateActivityTimeRange2 = (v: string) => {
        params.value.activityTimeStart = v;
    };
    const updateShowtimeRange2 = (v: string) => {
        params.value.showDatetimeStart = v;
    };

    const handleChange = () => {
        selectAll.value = params.value.showDevice.length === deviceList.length;
    };
    const toggleAll = () => {
        params.value.showDevice = selectAll.value ? deviceList.map(venue => venue.id) : [];
    };

    const resetDate = (val: number) => {
        if (val === 0) {
            rangeShowtime.value = null;
            rangeActivityTime.value = null;
        } else {
            showTime.value = null;
            activityTime.value = null;
        }
        params.value.activityTimeStart = '';
        params.value.activityTimeEnd = '';
        params.value.showDatetimeStart = '';
        params.value.showDatetimeEnd = '';
    };

    watch(() => params.value, updateParentData, { deep: true });

    defineExpose({
        validate,
    });

    const handleSelect = (v: number) => {
        if (!v) params.value.fileKey = '';
    };
    const validateFile = async () => {
        await formRef.value?.validate([{ path: 'fileKey', trigger: 'blur' }]);
    };
    const generateParams = () => {
        for (const key in params.value) {
            params.value[key] = props.curItemdetail[key];
        }

        if (params.value.periodType.toString() === '0') {
            showTime.value = params.value.showDatetimeStart || null;
            activityTime.value = params.value.activityTimeStart || null;
        } else {
            rangeShowtime.value =
                params.value.showDatetimeStart && params.value.showDatetimeEnd
                    ? [params.value.showDatetimeStart, params.value.showDatetimeEnd]
                    : null;
            rangeActivityTime.value =
                params.value.activityTimeStart && params.value.activityTimeEnd
                    ? [params.value.activityTimeStart, params.value.activityTimeEnd]
                    : null;
        }

        const showDevice = props.curItemdetail.showDevice;
        if (props.curItemdetail.activeType === 2 && showDevice) {
            if (typeof showDevice === 'string') {
                params.value.showDevice = showDevice.split(',').map((item: string) => Number(item));
            } else {
                params.value.showDevice = showDevice;
            }
            selectAll.value = params.value.showDevice.length == deviceList.length;
        }
    };

    //初始化数据
    const generateParamsArray = () => {
        if (params.value.mainTitleCns.length && params.value.activityNames.length) return;
        if (props.curItemdetail.id) {
            params.value.mainTitleCns = languageList.value.map((item: any) => {
                const curItemDetail = props.curItemdetail.mainTitleCns?.find((curItem: any) => curItem.language === item.languageCode);
                const detailsValue = curItemDetail ? curItemDetail.detail : '';
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    detail: detailsValue,
                };
            });

            params.value.activityNames = languageList.value.map((item: any) => {
                const curItemDetail = props.curItemdetail.activityNames?.find(cuurItem => cuurItem.language === item.languageCode);
                const detailsValue = curItemDetail ? curItemDetail.detail : '';
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    detail: detailsValue,
                };
            });
        } else {
            params.value.mainTitleCns = languageList.value.map((item: any) => {
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    detail: '',
                };
            });
            params.value.activityNames = languageList.value.map((item: any) => {
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    detail: '',
                };
            });
        }
    };

    onMounted(async () => {
        try {
            const { datas } = await queryLangeageList({});
            languageList.value = datas || [];
            generateParams();
            generateParamsArray();
        } catch (err) {
            console.error(err);
        }
    });
</script>

<template>
    <n-card class="flex-1 p-5 w-1000">
        <CustomForm ref="formRef" :model="params" :rules="rules" label-width="100">
            <n-card :title="$t('活动名称')" class="mb-15" v-if="languageList.length">
                <n-grid :cols="24" :x-gap="12">
                    <n-form-item-gi
                        label-width="80"
                        :span="8"
                        :label="item.languageName"
                        :path="`activityNames.${index}.detail`"
                        v-for="(item, index) in params.activityNames"
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('活动名称不能为空')}`,
                            trigger: ['input', 'blur'],
                        }"
                        :key="index">
                        <n-input v-model:value="item.detail" :maxlength="20" :placeholder="$t('不超过20个字')" />
                    </n-form-item-gi>
                </n-grid>
            </n-card>
            <n-card :title="$t('活动主标题')" class="mb-15" v-if="languageList.length">
                <n-grid :cols="24" :x-gap="12">
                    <n-form-item-gi
                        label-width="80"
                        :span="8"
                        :label="item.languageName"
                        v-for="(item, index) in params.mainTitleCns"
                        :key="index"
                        :path="`mainTitleCns.${index}.detail`"
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('活动主标题不能为空')}`,
                            trigger: ['input', 'blur'],
                        }">
                        <n-input v-model:value="item.detail" :maxlength="20" :placeholder="$t('不超过20个字')" />
                    </n-form-item-gi>
                </n-grid>
            </n-card>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('详情页地址')" :required="true" path="detailUrl">
                    <n-input v-model:value="params.detailUrl" :maxlength="200" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" v-if="props.curItemdetail.activeType === 2">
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
                <n-form-item-gi :span="12" :label="$t('活动对象')">
                    <n-select :options="activityObjects" v-model:value="params.target" @update:value="handleSelect" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('活动id')" :required="true">
                    <n-input disabled :value="params.activityNumber" />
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
            <div v-show="params.target">
                <n-grid :cols="24" :x-gap="12">
                    <n-form-item-gi :span="8" :label="$t('导入名单')">
                        <n-button type="warning" class="mr-20" @click="downloadTemplate">
                            {{ $t('下载模板') }}
                            <template #icon>
                                <TheIcon icon="ant-design:download-outlined" :size="16" />
                            </template>
                        </n-button>
                    </n-form-item-gi>
                    <n-form-item-gi :span="8" path="fileKey">
                        <CustomuploadFile v-model:value="params.fileKey" :target="params.target" @finish="validateFile">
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
            </div>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('活动周期')">
                    <n-radio-group v-model:value="params.periodType" @update:value="resetDate">
                        <n-space>
                            <n-radio :value="0">{{ $t('永久') }}</n-radio>
                            <n-radio :value="1">{{ $t('指定时间') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('展示时间')" :required="true" path="showDatetimeStart">
                    <n-date-picker
                        v-if="params.periodType.toString() === '0'"
                        v-model:formatted-value="showTime"
                        type="datetime"
                        @update:formatted-value="updateShowtimeRange2" />
                    <n-date-picker
                        v-else
                        v-model:formatted-value="rangeShowtime"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="updateShowtimeRange" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('活动时间')" :required="true" path="activityTimeStart">
                    <n-date-picker
                        v-if="params.periodType.toString() === '0'"
                        v-model:formatted-value="activityTime"
                        type="datetime"
                        @update:formatted-value="updateActivityTimeRange2" />
                    <n-date-picker
                        v-else
                        v-model:formatted-value="rangeActivityTime"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="updateActivityTimeRange" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </n-card>
</template>
