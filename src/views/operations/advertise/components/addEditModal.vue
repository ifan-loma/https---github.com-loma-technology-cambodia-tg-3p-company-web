<script lang="ts" setup>
    import { postSaveUpdateAd, postqueryactivitiesList, postquerygameCategoryDropDown } from '@/api';
    import { useCustomForm, useCustomModal, useLoading, useParams, useAllGameVenueList } from '@/hooks';
    import { type FormRules } from 'naive-ui';
    // import { getLastMonth, getLastWeek, getMonth, getToday, getWeek, getYesterday } from '@/utils';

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
    const range = ref<any[] | null>(null);
    const range_addedTime = ref(null);

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const optionList = ref<any[]>([]);

    const initialParams: Request_API.saveUpdateadvertisementParans = {
        id: null,
        carouselName: '',
        carouselAreaId: null,
        timeLimitType: 1,
        addedTime: '',
        removedTime: '',
        isRedirect: true,
        redirectTypeId: 101,
        redirectBaseUrl: null,
        carouselImagePath: '',
        status: 1,
        carouselCategory: 1,
    };

    const { t } = useI18n();
    const { loading, setLoading } = useLoading();
    const { gameVenueList } = useAllGameVenueList();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增'), t('编辑')],
    });
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveUpdateadvertisementParans>(initialParams, props);

    const jumpTargetList = [
        { label: t('跳转'), value: true },
        { label: t('不跳转'), value: false },
    ];

    const timeTypeList = [
        { label: t('限时'), value: 1 },
        { label: t('永久'), value: 2 },
    ];

    const rules = computed<FormRules>(() => {
        return {
            carouselImagePath: [
                {
                    required: true,
                    trigger: ['blur', 'input'],
                    message: t('请上传图片'),
                },
            ],
            carouselName: [
                {
                    required: true,
                    trigger: ['blur', 'input'],
                    message: t('请输入轮播图名称'),
                },
            ],
            addedTime: [
                {
                    required: true,
                    trigger: ['blur', 'input'],
                    message: t('请输入'),
                },
            ],
            redirectBaseUrl: [
                {
                    required: params.value.isRedirect ? true : false,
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
                    message: t('请选择轮播图区域'),
                    type: 'number',
                },
            ],
        };
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            await postSaveUpdateAd({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInitParams = () => {
        initParams();
        range.value = null;
        params.value.carouselCategory = props.carouselCategory;
        handleRedirectType(101);
    };
    const _generateParams = async () => {
        await handleRedirectType(params.value.redirectTypeId);
        generateParams();

        params.value.isRedirect = props.curItemdetail.isRedirect;
        params.value.timeLimitType === 1
            ? (range.value = [props.curItemdetail.addedTime, props.curItemdetail.removedTime])
            : (range_addedTime.value = props.curItemdetail.addedTime);
    };

    const handleRedirectType = async (val: number) => {
        params.value.redirectBaseUrl = null;
        if (val === 101) {
            setLoading(true);
            try {
                // const { datas } = await postquerygameCategoryDropDown({ params: { paramsFlag: 1 } });
                optionList.value = gameVenueList.value;
                // const url = props.redirectList.find((item: { id: number }) => item.id === 1)?.redirectBaseUrl ?? '';
                // optionList.value.forEach((item: any) => {
                //     item.redirectUrl = url + item.id;
                // });
            } finally {
                setLoading(false);
            }
        } else if (val === 102) {
            setLoading(true);
            try {
                const { datas } = await postqueryactivitiesList({ params: {} });
                optionList.value = datas ? datas.data : [];
                const url = props.redirectList.find((item: { id: number }) => item.id === 102).redirectBaseUrl;
                optionList.value.forEach((item: any) => {
                    item.redirectUrl = url + item.activeId;
                });
            } finally {
                setLoading(false);
            }
        } else return;
    };

    const updaterange = (v: string[]) => {
        params.value.addedTime = v[0];
        params.value.removedTime = v[1];
    };
    const updaterange2 = (v: string[]) => {
        params.value.addedTime = v.toString();
    };

    const handleInit = () => {
        props.curItemdetail.id ? _generateParams() : handleInitParams();
    };

    const afterLeave = () => {
        range_addedTime.value = null;
        range.value = null;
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
    <CustomModal
        v-model:show="showModal"
        class="w-600"
        :title="title"
        :loading="modalLoading"
        :handleInit="handleInit"
        @submit="submit"
        @after-leave="afterLeave">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('轮播图区域')" path="carouselAreaId">
                <n-select v-model:value="params.carouselAreaId" :options="crouselList" value-field="id" label-field="areaName" />
            </n-form-item>
            <n-form-item :label="$t('轮播图名称')" path="carouselName">
                <CustomInput v-model:value="params.carouselName" :placeholder="$t('请输入')" :maxlength="20" />
            </n-form-item>
            <n-form-item :label="$t('轮播图时效')" path="timeLimitType">
                <n-radio-group v-model:value="params.timeLimitType" name="timeLimitType">
                    <n-space>
                        <n-radio :value="item.value" v-for="item in timeTypeList" :key="item.value">{{ item.label }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('时间')" path="addedTime">
                <n-date-picker
                    v-if="params.timeLimitType === 1"
                    v-model:formatted-value="range"
                    type="datetimerange"
                    value-format="yyyy-MM-dd HH:mm:ss"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="updaterange" />
                <n-date-picker v-else v-model:formattedValue="range_addedTime" type="datetime" @update:formatted-value="updaterange2" />
            </n-form-item>
            <n-form-item :label="$t('是否跳转')" path="isRedirect">
                <n-radio-group v-model:value="params.isRedirect" name="isRedirect">
                    <n-space>
                        <n-radio :value="item.value" v-for="item in jumpTargetList" :key="item.value">{{ item.label }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <div v-show="params.isRedirect">
                <n-form-item :label="$t('跳转目标')" path="redirectTypeId">
                    <n-select
                        v-model:value="params.redirectTypeId"
                        :options="redirectList"
                        value-field="id"
                        label-field="redirectTypeName"
                        @update:value="handleRedirectType" />
                </n-form-item>
                <n-form-item
                    :label="params.redirectTypeId === 101 ? $t('游戏') : params.redirectTypeId === 102 ? $t('活动') : $t('URL链接')"
                    path="redirectUrl">
                    <n-select
                        v-if="[101, 102].includes(params.redirectTypeId)"
                        v-model:value="params.redirectBaseUrl"
                        :options="optionList"
                        :loading="loading"
                        :label-field="params.redirectTypeId === 101 ? 'gameVenueNameCn' : 'activeName'"
                        :value-field="params.redirectTypeId === 101 ? 'gameVenueId' : 'activeId'" />
                    <CustomInput v-else v-model:value="params.redirectBaseUrl" />
                </n-form-item>
            </div>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="24" :label="$t('图片上传')" path="carouselImagePath">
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
