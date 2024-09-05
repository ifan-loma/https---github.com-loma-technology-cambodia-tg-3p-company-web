<script lang="ts" setup>
    import { findLanguageBoxList, postSaveUpdateAd, postqueryactivitiesList } from '@/api';
    import { useAllGameVenueList, useCustomForm, useCustomModal, useLoading, useParams } from '@/hooks';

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
        redirectTypeId: 1,
        redirectUrl: null,
        carouselImagePath: '',
        imageInfos: [],
        status: 1,
        carouselCategory: 1,
    };

    const { t } = useI18n();
    const { loading, setLoading } = useLoading();
    const { gameVenueList } = useAllGameVenueList();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_new'), t('edit')],
    });
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveUpdateadvertisementParans>(initialParams, props);

    const jumpTargetList = [
        { label: t('redirect'), value: true },
        { label: t('do_not'), value: false },
    ];

    const timeTypeList = [
        { label: t('limited_time'), value: 1 },
        { label: t('permanent'), value: 2 },
    ];

    const rules = computed(() => {
        return {
            carouselImagePath: [
                {
                    required: true,
                    trigger: ['blur', 'input'],
                    message: t('please_upload_an'),
                },
            ],
            carouselName: [
                {
                    required: true,
                    trigger: ['blur', 'input'],
                    message: t('please_enter_the_carousel'),
                },
            ],
            addedTime: [
                {
                    required: true,
                    trigger: ['blur', 'input'],
                    message: t('please_enter'),
                },
            ],
            redirectUrl: [
                {
                    type: [1, 2].includes(params.value.redirectTypeId) ? 'number' : null,
                    required: params.value.isRedirect ? true : false,
                    trigger: ['blur', 'input'],
                    message: t('please_select'),
                },
            ],
            removedTime: [
                {
                    required: true,
                    trigger: ['blur', 'input'],
                    message: t('please_enter'),
                },
            ],
            carouselAreaId: [
                {
                    required: true,
                    trigger: ['blur', 'input'],
                    message: t('please_select_the_carousel'),
                    type: 'number',
                },
            ],
        };
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            await postSaveUpdateAd({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
        params.value.redirectUrl = null;
        handleRedirectType(1);
    };
    const _generateParams = async () => {
        generateParams();
        await handleRedirectType(params.value.redirectTypeId);

        params.value.isRedirect = props.curItemdetail.isRedirect;
        params.value.redirectUrl = [1, 2].includes(params.value.redirectTypeId) ? Number(params.value.redirectUrl) : params.value.redirectUrl;
        params.value.timeLimitType === 1
            ? (range.value = [props.curItemdetail.addedTime, props.curItemdetail.removedTime])
            : (range_addedTime.value = props.curItemdetail.addedTime);
        params.value.imageInfos = [];
    };

    const handleRedirectType = async (val: number) => {
        if (val === 1) {
            setLoading(true);
            try {
                optionList.value = gameVenueList.value;
            } finally {
                setLoading(false);
            }
        } else if (val === 2) {
            setLoading(true);
            try {
                const { datas } = await postqueryactivitiesList({ params: {} });
                optionList.value = datas ? datas.data : [];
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

    //获取语言列表
    const getLanguageList = async () => {
        params.value.imageInfos = [];
        try {
            const { datas } = await findLanguageBoxList();
            datas &&
                datas.forEach((item: any) => {
                    if (props.curItemdetail.id) {
                        props.curItemdetail.imageInfo.forEach((i: any) => {
                            if (item.languageCode === i.languageCode) {
                                params.value.imageInfos.push({
                                    imagePath: i.imagePath,
                                    languageCode: item.languageCode,
                                    languageName: item.languageName,
                                });
                            }
                        });
                    } else {
                        params.value.imageInfos.push({
                            imagePath: '',
                            languageCode: item.languageCode,
                            languageName: item.languageName,
                        });
                    }
                });
        } catch (err) {
            console.error(err);
        }
    };

    watch(
        () => props.carouselCategory,
        n => {
            if (n) {
                params.value.carouselCategory = n;
            }
        },
    );
    watch(
        () => props.show,
        o => {
            if (o) getLanguageList();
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
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" label-width="100">
            <n-form-item :label="$t('carousel_area')" path="carouselAreaId">
                <n-select v-model:value="params.carouselAreaId" :options="crouselList" value-field="id" label-field="areaName" />
            </n-form-item>
            <n-form-item :label="$t('carousel_name')" path="carouselName">
                <CustomInput v-model:value="params.carouselName" :placeholder="$t('please_enter')" :maxlength="20" />
            </n-form-item>
            <n-form-item :label="$t('carousel_validity')" path="timeLimitType">
                <n-radio-group v-model:value="params.timeLimitType" name="timeLimitType">
                    <n-space>
                        <n-radio :value="item.value" v-for="item in timeTypeList" :key="item.value">{{ item.label }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('time')" path="addedTime">
                <n-date-picker
                    v-if="params.timeLimitType === 1"
                    v-model:formatted-value="range"
                    type="datetimerange"
                    value-format="yyyy-MM-dd HH:mm:ss"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="updaterange" />
                <n-date-picker v-else v-model:formattedValue="range_addedTime" type="datetime" @update:formatted-value="updaterange2" />
            </n-form-item>
            <n-form-item :label="$t('is_there')" path="isRedirect">
                <n-radio-group v-model:value="params.isRedirect" name="isRedirect">
                    <n-space>
                        <n-radio :value="item.value" v-for="item in jumpTargetList" :key="item.value">{{ item.label }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <div v-show="params.isRedirect">
                <n-form-item :label="$t('redirect_target')" path="redirectTypeId">
                    <n-select
                        v-model:value="params.redirectTypeId"
                        :options="redirectList"
                        value-field="id"
                        label-field="redirectTypeName"
                        @update:value="handleRedirectType" />
                </n-form-item>
                <n-form-item
                    :label="params.redirectTypeId === 1 ? $t('game') : params.redirectTypeId === 2 ? $t('event') : $t('url_link')"
                    path="redirectUrl">
                    <n-select
                        v-if="[1, 2].includes(params.redirectTypeId)"
                        v-model:value="params.redirectUrl"
                        :options="optionList"
                        :loading="loading"
                        :label-field="params.redirectTypeId === 1 ? 'gameVenueNameCn' : 'activeName'"
                        :value-field="params.redirectTypeId === 1 ? 'gameVenueId' : 'activeType'" />
                    <CustomInput v-else v-model:value="params.redirectUrl as string" />
                </n-form-item>
            </div>
            <n-grid x-gap="12" :cols="2">
                <n-form-item-gi
                    :label="item.languageName"
                    :path="`imageInfos[${index}].imagePath`"
                    v-for="(item, index) in params.imageInfos"
                    :rule="{
                        required: true,
                        message: $t('please_upload_an'),
                        trigger: ['change'],
                    }"
                    :key="index">
                    <Customupload v-model:src="item.imagePath" @finish="validate" showPreview class="w-120" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
        <n-space vertical align="center">
            <div class="text-12 color-#d03030">
                {{ $t('please_upload_an_image') }}
                {{ $t('image_size_ratio') }}
            </div>
        </n-space>
    </CustomModal>
</template>
