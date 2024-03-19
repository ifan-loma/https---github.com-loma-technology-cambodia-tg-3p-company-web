<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { useParams, useCustomForm, useCustomModal } from '@/hooks';
    import { postSaveUpdateAd, postqueryactivitiesList, postquerygameCategoryDropDown } from '@/api';
    import { getLastMonth, getLastWeek, getMonth, getToday, getWeek, getYesterday } from '@/utils';

    interface Props {
        show: boolean;
        curItemdetail: any;
        redirectList: any;
        crouselList: any;
        carouselCategory: number;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const range = ref<any>();
    const range_addedTime = ref(null);

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const optionList = ref([]);
    const initialParams: Request_API.saveUpdateadvertisementParans = {
        id: null,
        carouselName: '',
        carouselAreaId: null,
        timeLimitType: 1,
        addedTime: '',
        removedTime: '',
        isRedirect: 1,
        redirectTypeId: 3,
        redirectUrl: '',
        carouselImagePath: '',
        status: 1,
        carouselCategory: 1,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增'), t('编辑')],
    });
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveUpdateadvertisementParans>(initialParams, props);

    const jumpTargetList = [
        { label: t('跳转'), value: 1 },
        { label: t('不跳转'), value: 0 },
    ];
    const timeTypeList = [
        { label: t('限时'), value: 1 },
        { label: t('永久'), value: 2 },
    ];

    const rules: FormRules = {
        carouselImagePath: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请输入'),
            },
        ],
        carouselName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请输入'),
            },
        ],
        addedTime: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请输入'),
            },
        ],
        redirectUrl: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请输入'),
            },
        ],
        removedTime: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请输入'),
            },
        ],
        carouselAreaId: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请输入'),
                type: 'number',
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await postSaveUpdateAd({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('审核') : t('新增黑名单'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInitParams = () => {
        initParams();
        range.value = {};
        params.value.carouselCategory = props.carouselCategory;
    };
    const _generateParams = () => {
        generateParams();
        params.value.isRedirect = Number(props.curItemdetail.status);
        params.value.timeLimitType === 1
            ? (range.value = [props.curItemdetail.addedTime, props.curItemdetail.removedTime])
            : (range_addedTime.value = props.curItemdetail.addedTime);
    };
    const handleInit = () => {
        props.curItemdetail.id ? _generateParams() : handleInitParams();
    };

    const handleRedirectType = async (val: number) => {
        params.value.redirectUrl = '';
        if (val === 1) {
            const { datas } = await postquerygameCategoryDropDown({ params: { paramsFlag: 1 } });
            optionList.value = datas ? datas : [];
        } else if (val === 4) {
            const { datas } = await postqueryactivitiesList({ params: {} });
            optionList.value = datas ? datas.data : [];
        } else return;
    };
    const handleRedirectUrl = (val: number) => {
        const url = props.redirectList.find((item: { id: number }) => item.id === params.value.redirectTypeId).redirectBaseUrl;
        params.value.redirectUrl = url + val;
    };

    const updaterange = (v: string[]) => {
        params.value.addedTime = v[0];
        params.value.removedTime = v[1];
    };
    const updaterange2 = (v: string[]) => {
        params.value.addedTime = v.toString();
    };

    watch(
        () => props.carouselCategory,
        n => {
            if (n) {
                params.value.carouselCategory = n;
            }
        },
    );
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('轮播图排序')" path="carouselAreaId">
                <n-select
                    v-model:value="params.carouselAreaId"
                    :placeholder="$t('请输入中文名称')"
                    :options="crouselList"
                    value-field="id"
                    label-field="areaName" />
            </n-form-item>
            <n-form-item :label="$t('轮播图名称')" path="carouselName">
                <CustomInput v-model:value="params.carouselName" :placeholder="$t('请输入')" :maxlength="20" :disabled="isEdit ? true : false" />
            </n-form-item>
            <n-form-item :label="$t('轮播图时效')" path="timeLimitType">
                <n-select v-model:value="params.timeLimitType" :options="timeTypeList" />
            </n-form-item>
            <template v-if="params.timeLimitType == 1">
                <n-form-item :label="$t('时间')" path="addedTime">
                    <n-date-picker
                        v-model:formatted-value="range"
                        type="datetimerange"
                        value-format="yyyy-MM-dd HH:mm:ss"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="updaterange" />
                </n-form-item>
            </template>
            <template v-else>
                <n-form-item :label="$t('时间')" path="addedTime">
                    <n-date-picker
                        v-model:formattedValue="range_addedTime"
                        type="datetime"
                        @update:formatted-value="updaterange2"
                        :default-value="Date.now()"
                        :is-date-disabled="dateDisabled" />
                </n-form-item>
            </template>

            <n-form-item :label="$t('是否跳转')" path="isRedirect">
                <n-select v-model:value="params.isRedirect" :options="jumpTargetList" />
            </n-form-item>
            <template v-if="params.isRedirect">
                <n-form-item :label="$t('跳转目标')" path="redirectTypeId">
                    <n-select
                        v-model:value="params.redirectTypeId"
                        :options="redirectList"
                        value-field="id"
                        label-field="redirectTypeName"
                        @update:value="handleRedirectType" />
                </n-form-item>
                <template v-if="params.redirectTypeId === 1">
                    <n-form-item :label="$t('游戏')" path="redirectUrl">
                        <n-select
                            v-model:value="params.redirectUrl"
                            :options="optionList"
                            @update:value="handleRedirectUrl"
                            label-field="categoryNameCn"
                            value-field="id" />
                    </n-form-item>
                </template>
                <template v-else-if="params.redirectTypeId === 4">
                    <n-form-item :label="$t('活动')" path="redirectUrl">
                        <n-select
                            v-model:value="params.redirectUrl"
                            :options="optionList"
                            @update:value="handleRedirectUrl"
                            label-field="activeName"
                            value-field="activeId" />
                    </n-form-item>
                </template>
                <template v-else>
                    <n-form-item :label="$t('URL链接')" path="redirectUrl">
                        <CustomInput v-model:value="params.redirectUrl" :placeholder="$t('请输入')" />
                    </n-form-item>
                </template>
            </template>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="24" :label="$t('请输入')" path="carouselImagePath">
                    <Customupload v-model:src="params.carouselImagePath" @finish="validate" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
        <n-space vertical align="center">
            <div class="text-12 color-#d03030">
                {{ $t('请上传大小不超过1MB格式为png/jpg/jpeg的图片') }}
            </div>
        </n-space>
    </CustomModal>
</template>
