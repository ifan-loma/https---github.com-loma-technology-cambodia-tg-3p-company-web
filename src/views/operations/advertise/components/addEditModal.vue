<script lang="ts" setup>
    import { postSaveUpdateAd, postqueryactivitiesList } from '@/api';
    import { useCustomForm, useCustomModal, useLangLabel, useLoading, useParams } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: any;
        redirectList: any;
        crouselList: any;
        carouselCategory: number;
        displayPlatformOptions: any;
        gameVenueList: any;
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

    const { t, locale } = useI18n();
    const { loading, setLoading } = useLoading();

    const { languageList } = useLangLabel();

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
        params.value.redirectUrl = [1, 2].includes(params.value.redirectTypeId)
            ? Number(props.curItemdetail.redirectUrl)
            : props.curItemdetail.redirectUrl;

        params.value.timeLimitType === 1
            ? (range.value = [props.curItemdetail.addedTime, props.curItemdetail.removedTime])
            : (range_addedTime.value = props.curItemdetail.addedTime);
    };

    const handleRedirectType = async (val: number) => {
        params.value.redirectUrl = '';
        if (val === 1) {
            optionList.value = props.gameVenueList;
            optionList.value = optionList.value.filter(v => v.status.toString() === '0');
            params.value.redirectUrl = optionList.value[0].value;
        } else if (val === 2) {
            setLoading(true);
            try {
                const { datas } = await postqueryactivitiesList({ params: {} });
                optionList.value = datas ? datas.data : [];
                optionList.value.forEach((item: any) => {
                    item.activeName = item.activityNames?.find((i: any) => i.language === locale.value).detail;
                });
                optionList.value = optionList.value.filter(v => v.status.toString() === '1' || v.status.toString() === '2');

                params.value.redirectUrl = optionList.value[0].activeId;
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
        getimageInfos();
    };

    //获取语言列表
    const getimageInfos = async () => {
        params.value.imageInfos = [];
        languageList.value.forEach((item: any) => {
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
    };

    const radioChange = (val: any) => {
        params.value.addedTime = '';
        params.value.removedTime = '';
        range.value = null;
        range_addedTime.value = null;
    };
    watch(
        () => props.show,
        o => {
            if (o) {
                handleInit();
            }
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="1000" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" :label-width="locale === 'zh_CN' ? '' : '150'">
                <n-form-item :label="$t('carousel_name')" path="carouselName">
                    <CustomInput v-model:value="params.carouselName" :placeholder="$t('carousel_name')" :maxlength="20" />
                </n-form-item>
                <n-form-item :label="$t('Display_platform')" label-placement="left" required>
                    <n-select v-model:value="params.carouselCategory" :options="displayPlatformOptions" class="w-200" />
                </n-form-item>
                <n-form-item :label="$t('Display_area')" path="carouselAreaId">
                    <n-select v-model:value="params.carouselAreaId" :options="crouselList" value-field="id" label-field="areaName" class="w-200" />
                </n-form-item>
                <n-form-item :label="$t('Display_timeliness')" path="timeLimitType" required>
                    <n-radio-group v-model:value="params.timeLimitType" name="timeLimitType" @update:value="radioChange">
                        <n-space>
                            <n-radio :value="item.value" v-for="item in timeTypeList" :key="item.value">{{ item.label }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item>
                <n-form-item :label="$t('Display_cycle')" path="addedTime">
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
                <n-form-item :label="$t('is_there')" path="isRedirect" required>
                    <n-radio-group v-model:value="params.isRedirect" name="isRedirect">
                        <n-space>
                            <n-radio :value="item.value" v-for="item in jumpTargetList" :key="item.value">{{ item.label }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item>
                <n-form-item :label="$t('redirect_target')" path="redirectTypeId" required v-show="params.isRedirect">
                    <n-select
                        v-model:value="params.redirectTypeId"
                        :options="redirectList"
                        value-field="id"
                        label-field="redirectTypeName"
                        @update:value="handleRedirectType"
                        class="w-200" />
                </n-form-item>
                <n-form-item
                    :label="params.redirectTypeId === 1 ? $t('game') : params.redirectTypeId === 2 ? $t('event') : $t('url_link')"
                    path="redirectUrl"
                    v-show="params.isRedirect">
                    <n-select
                        v-if="[1, 2].includes(params.redirectTypeId)"
                        v-model:value="params.redirectUrl"
                        :options="optionList"
                        :loading="loading"
                        :label-field="params.redirectTypeId === 1 ? 'label' : 'activeName'"
                        :value-field="params.redirectTypeId === 1 ? 'value' : 'activeId'"
                        class="w-200" />

                    <CustomInput v-else v-model:value="(params.redirectUrl as string)" />
                </n-form-item>
                <n-card :title="$t('Carousel')">
                    <template #header-extra>
                        <div class="text-12 color-#ed1324">
                            <div>*&nbsp;{{ $t('please_upload_an_image') }}</div>
                            <div>*&nbsp;{{ params.carouselCategory === 3 ? $t('image_size_ratio_five') : $t('image_size_ratio') }}</div>
                        </div>
                    </template>
                    <n-grid x-gap="12" :cols="6">
                        <n-form-item-gi
                            label-placement="top"
                            label-align="left"
                            :label="item.languageName"
                            :path="`imageInfos[${index}].imagePath`"
                            v-for="(item, index) in params.imageInfos"
                            :rule="{
                                required: ['zh-CN', 'en-US'].includes(item.languageCode) ? true : false,
                                message: $t('please_upload_an'),
                                trigger: ['change'],
                            }"
                            :key="index">
                            <Customupload
                                v-model:src="item.imagePath"
                                :aspectRatio="params.carouselCategory === 3 ? 5 / 1 : 3 / 1"
                                @finish="validate"
                                showPreview
                                class="w-120" />
                        </n-form-item-gi>
                    </n-grid>
                </n-card>
            </CustomForm>
            <template #footer>
                <div class="w-100% f-c-c">
                    <n-button type="primary" @click="submit" :loading="modalLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
</template>
