<script lang="ts" setup>
    import { jsonToSheetXlsx } from '@/utils';
    import { type FormRules } from 'naive-ui';

    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
        (e: 'ruleFormRefValidateResult', val: any): void;
    }

    const props = defineProps<{
        curItemdetail: any;
        languageList: any;
    }>();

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
        // detailUrl: '',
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

    const formRef = ref<any>(null);
    const rules = computed<FormRules>(() => {
        return {
            // detailUrl: [{ required: true, message: t('please_enter_the_detail'), trigger: ['blur', 'input'] }],
            mainTitleCn: [{ required: true, message: t('please_enter_the_main'), trigger: ['blur', 'input'] }],
            showDatetimeStart: [{ required: true, message: t('please_enter_the_display'), trigger: ['blur', 'input'], type: 'date' }],
            activityTimeStart: [{ required: true, message: t('please_enter_the_event'), trigger: ['blur', 'input'], type: 'date' }],
            fileKey: [{ required: params.value.target ? true : false, message: t('please_upload_an_excel'), trigger: ['blur', 'input'] }],
        };
    });

    const activityObjects = [
        { value: 0, label: t('all_members') },
        { value: 1, label: t('members_on') },
    ];

    const downloadTemplate = () => {
        jsonToSheetXlsx({
            data: [],
            header: {
                name: t('member_account_(please'),
            },
            filename: `${t('event_member')}`,
            json2sheetOpts: {
                header: ['name'],
            },
        });
    };

    const updateParentData = () => {
        emit('update:data', params.value, 'basic');
        exposeFormRefValidateResult();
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

    // const handleChange = () => {
    //     selectAll.value = params.value.showDevice.length === deviceList.length;
    // };
    // const toggleAll = () => {
    //     params.value.showDevice = selectAll.value ? deviceList.map(venue => venue.id) : [];
    // };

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
        if (props.curItemdetail?.activityNames.length > 0) {
            params.value.activityNames = props.languageList.map((item: any) => {
                const curItemDetail = props.curItemdetail.activityNames?.find(cuurItem => cuurItem.language === item.languageCode);
                const detailsValue = curItemDetail ? curItemDetail.detail : '';
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    detail: detailsValue,
                };
            });
        } else {
            params.value.activityNames = props.languageList.map((item: any) => {
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    detail: '',
                };
            });
        }

        if (props.curItemdetail?.mainTitleCns.length > 0) {
            params.value.mainTitleCns = props.languageList.map((item: any) => {
                const curItemDetail = props.curItemdetail.mainTitleCns?.find((curItem: any) => curItem.language === item.languageCode);
                const detailsValue = curItemDetail ? curItemDetail.detail : '';
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    detail: detailsValue,
                };
            });
        } else {
            params.value.mainTitleCns = props.languageList.map((item: any) => {
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    detail: '',
                };
            });
        }
    };

    const exposeFormRefValidateResult = async () => {
        await formRef.value?.validate((valid: any) => {
            emit('ruleFormRefValidateResult', {
                validResult: !valid, //表单验证结果
                typeKey: 'basic', //对应组件的标识
            });
        });
    };

    defineExpose({
        exposeFormRefValidateResult,
    });

    watchEffect(() => {
        generateParams();
        generateParamsArray();
    });
</script>

<template>
    <n-card>
        <n-form ref="formRef" :model="params" :rules="rules" label-width="100">
            <n-card :title="$t('activity_name')" class="mb-15" v-if="languageList.length">
                <n-grid :cols="24" :x-gap="12">
                    <n-form-item-gi
                        label-width="80"
                        :span="8"
                        :label="item.languageName"
                        :path="`activityNames.${index}.detail`"
                        v-for="(item, index) in params.activityNames"
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('event_name')}`,
                            trigger: ['input', 'blur'],
                        }"
                        :key="index">
                        <n-input v-model:value="item.detail" :maxlength="100" :placeholder="$t('not_exceeding')" />
                    </n-form-item-gi>
                </n-grid>
            </n-card>
            <n-card :title="$t('activity_main')" class="mb-15" v-if="languageList.length">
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
                            message: `${item.languageName}${$t('main_title')}`,
                            trigger: ['input', 'blur'],
                        }">
                        <n-input v-model:value="item.detail" :maxlength="100" :placeholder="$t('not_exceeding')" />
                    </n-form-item-gi>
                </n-grid>
            </n-card>

            <!-- <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('detail_page')" :required="true" path="detailUrl">
                    <n-input v-model:value="params.detailUrl" :maxlength="200" />
                </n-form-item-gi>
            </n-grid> -->
            <!-- <n-grid :cols="24" :x-gap="12" v-if="props.curItemdetail.activeType === 2">
                <n-form-item-gi :span="18" :label="$t('display_device')" :required="true" path="showDevice">
                    <n-checkbox class="w-150" v-model:checked="selectAll" @update:checked="toggleAll">{{ $t('select_all') }}</n-checkbox>
                    <n-checkbox-group v-model:value="params.showDevice" @update:value="handleChange">
                        <n-space>
                            <n-checkbox v-for="item in deviceList" :key="item.label" :value="item.id">
                                {{ item.label }}
                            </n-checkbox>
                        </n-space>
                    </n-checkbox-group>
                </n-form-item-gi>
            </n-grid> -->
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('activity_target')">
                    <n-select :options="activityObjects" v-model:value="params.target" @update:value="handleSelect" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('event_id')" :required="true">
                    <n-input disabled :value="params.activityNumber" />
                </n-form-item-gi>
                <n-form-item-gi :span="10" :label="$t('event_switch')">
                    <n-radio-group v-model:value="params.status">
                        <n-space>
                            <n-radio :value="1">{{ $t('open') }}</n-radio>
                            <n-radio :value="0">{{ $t('close') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <div v-show="params.target">
                <n-grid :cols="24" :x-gap="12">
                    <n-form-item-gi :span="8" :label="$t('import_list')">
                        <n-button type="warning" class="mr-20" @click="downloadTemplate">
                            {{ $t('download_template') }}
                            <template #icon>
                                <TheIcon icon="ant-design:download-outlined" :size="16" />
                            </template>
                        </n-button>
                    </n-form-item-gi>
                    <n-form-item-gi :span="8" path="fileKey">
                        <CustomuploadFile v-model:value="params.fileKey" :target="params.target" @finish="validateFile">
                            <template #default>
                                <n-button type="warning">
                                    {{ $t('bulk_import') }}
                                    <template #icon>
                                        <TheIcon icon="ant-design:upload-outlined" :size="16" />
                                    </template>
                                </n-button>
                            </template>
                        </CustomuploadFile>
                    </n-form-item-gi>
                </n-grid>
            </div>
            <n-grid :cols="24" :x-gap="12" v-if="params.activeType.toString() !== '2' && params.activeType.toString() !== '3'">
                <n-form-item-gi :span="18" :label="$t('activity_period')">
                    <n-radio-group v-model:value="params.periodType" @update:value="resetDate">
                        <n-space>
                            <n-radio :value="0">{{ $t('permanent') }}</n-radio>
                            <n-radio :value="1">{{ $t('designated_time') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('display_time')" :required="true" path="showDatetimeStart">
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
                        :start-placeholder="$t('start_date')"
                        :end-placeholder="$t('end_date')"
                        @update:formatted-value="updateShowtimeRange" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('activity_time')" :required="true" path="activityTimeStart">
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
                        :start-placeholder="$t('start_date')"
                        :end-placeholder="$t('end_date')"
                        @update:formatted-value="updateActivityTimeRange" />
                </n-form-item-gi>
            </n-grid>
        </n-form>
    </n-card>
</template>
