<script lang="ts" setup>
    import type { FormRules, NDatePicker, UploadFileInfo, UploadCustomRequestOptions } from 'naive-ui';
    import { useCustomForm } from '@/hooks';
    import { useUserStore } from '@/store';
    import { downloadTemplate } from '@/utils';
    const userStore = useUserStore();
    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }
    const rangeShowtime = ref<any>();
    const rangeActivityTime = ref<any>();
    const fileList = ref<UploadFileInfo[]>([]);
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
        activeType: 3,
        status: 1,
        // showDevice: [],
        fileKey: '',
    });

    const { formRef, validate } = useCustomForm();
    const selectAll = ref(false);

    const rules: FormRules = {
        activityName: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'] }],
        detailUrl: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'] }],
        mainTitleCn: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'] }],
    };

    const activityObjects = [
        { value: 0, label: t('全部会员') },
        { value: 1, label: t('名单内会员') },
    ];

    const generateParams = () => {
        console.log('1111111');
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail[key];
            }
        }
        if (params.value.periodType) {
            rangeShowtime.value = params.value.showDatetimeStart;
            rangeActivityTime.value = params.value.activityTimeStart;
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

        // params.value.showDevice = params.value.showDevice.map(venue => venue.id);
        // // params.value.showDevice = deviceList.filter(venue => params.value.showDevice.includes(venue.id));
        // console.log('params', params.value.showDevice);

        // selectAll.value = params.value.showDevice.length == deviceList.length;
    };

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

    watch(() => props.curItemdetail, generateParams, { immediate: true, deep: true });

    const updateParentData = () => {
        // const showDeviceData = deviceList.filter(venue => params.value.showDevice.includes(venue.id));
        // const showDeviceData = deviceList.filter(venue => venue.id).map(venue => venue.id);
        // const dd = showDeviceData.map(venue => venue.id);
        // console.log('showDeviceData', showDeviceData);
        // console.log('dd', dd);
        const data = {
            ...params.value,
            // showDevice: dd,
            // showDevice: showDeviceData,
        };

        emit('update:data', data, 'basic');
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

    // const remove = ({ file }) => {
    //     params.value.fileKey = '';
    // };

    // const customRequest = ({ file, action, onFinish, onError, onProgress }: UploadCustomRequestOptions) => {
    //     const formData = new FormData();

    //     formData.append('file', file.file as File);
    //     fetch(action as string, {
    //         method: 'POST',
    //         body: formData,
    //     })
    //         .then(response => {
    //             if (!response.ok) {
    //                 throw new Error('Network response was not ok');
    //             }
    //             return response.json();
    //         })
    //         .then(json => {
    //             console.log('json', json);
    //             if (json.code === 1) {
    //                 throw new Error('File upload failed');
    //             } else {
    //                 onFinish();
    //                 params.value.fileKey = json.message;
    //             }
    //         })
    //         .catch(error => {
    //             console.error(error.message);
    //             onError();
    //         });
    // };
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
            <!-- <n-grid :cols="24" :x-gap="12">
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
            </n-grid> -->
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
                    <!-- <n-upload
                        :multiple="false"
                        v-model:file-list="fileList"
                        :show-remove-button="true"
                        :action="userStore.gettemplateupLoadUrl"
                        :headers="{
                            Authorization: userStore.getJWT,
                        }"
                        accept="application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                        :custom-request="customRequest"
                        :max="1"
                        @remove="remove">
                        <n-button type="warning">
                            {{ $t('批量导入') }}
                            <template #icon>
                                <TheIcon icon="ant-design:upload-outlined" :size="16" />
                            </template>
                        </n-button>
                    </n-upload> -->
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
                    <n-form-item-gi :span="12" :label="$t('展示时间')" :required="true">
                        <n-date-picker v-model:formatted-value="rangeShowtime" type="datetime" @update:formatted-value="updateShowtimeRange" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="12" :label="$t('活动时间')" :required="true">
                        <n-date-picker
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
