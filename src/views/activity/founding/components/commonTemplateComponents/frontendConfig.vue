<script lang="ts" setup>
    import { useCustomForm, useLangLabel } from '@/hooks';

    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const { languageList } = useLangLabel();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const params = ref({
        activityImages: [] as any,
    });
    const { formRef, validate } = useCustomForm();

    defineExpose({
        validate,
    });

    const CustomuploadRef = ref();

    const generateParamsArray = () => {
        if (props.curItemdetail?.activityImages.length > 0) {
            params.value.activityImages = languageList.value.map((item: any) => {
                const curItemDetail = props.curItemdetail.activityImages.find((curItem: any) => curItem.language === item.languageCode);
                const appMainPic = curItemDetail ? curItemDetail.appMainPic : '';
                const appListPic = curItemDetail ? curItemDetail.appListPic : '';
                const pcMainPic = curItemDetail ? curItemDetail.pcMainPic : '';
                const pcListPic = curItemDetail ? curItemDetail.pcListPic : '';
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    appMainPic: appMainPic,
                    appListPic: appListPic,
                    pcMainPic: pcMainPic,
                    pcListPic: pcListPic,
                };
            });
        } else {
            params.value.activityImages = languageList.value.map((item: any) => {
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    appMainPic: '',
                    appListPic: '',
                    pcMainPic: '',
                    pcListPic: '',
                };
            });
        }
    };
    const updateParentData = () => {
        emit('update:data', params.value, 'frontend');
    };

    const clearImg = () => {
        CustomuploadRef.value.forEach((item: any) => {
            item.clean();
        });
    };

    const replaceIcon = (type, pos, item: any) => {
        params.value.activityImages.forEach((listItem: any) => {
            if (type === 'app') {
                if (pos === 'main') {
                    listItem.appMainPic = item.appMainPic;
                } else {
                    listItem.appListPic = item.appListPic;
                }
            } else {
                if (pos === 'main') {
                    listItem.pcMainPic = item.pcMainPic;
                } else {
                    listItem.pcListPic = item.pcListPic;
                }
            }
        });
    };

    watch(() => params.value, updateParentData, { deep: true });

    watch(
        () => props.curItemdetail?.id,
        () => {
            generateParamsArray();
        },
        {
            immediate: true,
        },
    );

    const finish = () => {
        formRef.value?.validate([{ path: 'fileKey', trigger: 'blur' }]);
    };
</script>

<template>
    <CustomForm ref="formRef" :model="params">
        <div>
            <p class="text-12 color-#d03030">*{{ $t('please_upload_an_image!') }}</p>
            <p class="text-12 color-#d03030">*{{ $t('the_aspect') }}</p>
            <p class="text-12 color-#d03030">*{{ $t('the_aspect_ratio') }}</p>
            <n-button class="mb-10" type="primary" @click="clearImg">{{ $t('one-click_clear') }}</n-button>
        </div>
        <n-card v-for="(item, index) in params.activityImages" :key="index" class="mb-25 w-1000">
            <h1 class="mb-20 flex-y-center text-16">{{ item.languageName }}</h1>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12">
                    <n-form-item
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('app_main_image')}`,
                            trigger: ['input', 'blur'],
                        }"
                        class="w-33%"
                        :path="`activityImages.${index}.appMainPic`"
                        :label="$t('app_main')"
                        label-placement="top"
                        label-align="left">
                        <template #label v-if="['zh-CN', 'en-US'].includes(item.language)">
                            <span class="mr-10">{{ $t('app_main') }}</span>
                            <n-tooltip>
                                <template #trigger>
                                    <n-button size="small" :disabled="!item.appMainPic" type="info" @click="replaceIcon('app', 'main', item)">
                                        {{ $t('fill') }}
                                    </n-button>
                                </template>
                                {{ $t('use_this') }}
                            </n-tooltip>
                        </template>
                        <Customupload ref="CustomuploadRef" v-model:src="item.appMainPic" @finish="finish" />
                    </n-form-item>
                </n-form-item-gi>
                <n-form-item-gi :span="12" :path="`activityImages.${index}.appListPic`">
                    <n-form-item
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('app_list_image')}`,
                            trigger: ['input', 'blur'],
                        }"
                        class="w-33%"
                        :path="`activityImages.${index}.appListPic`"
                        :label="$t('app_main')"
                        label-placement="top"
                        label-align="left">
                        <template #label v-if="['zh-CN', 'en-US'].includes(item.language)">
                            <span class="mr-10">{{ $t('app_list') }}</span>
                            <n-tooltip>
                                <template #trigger>
                                    <n-button size="small" :disabled="!item.appListPic" type="info" @click="replaceIcon('app', 'list', item)">
                                        {{ $t('fill') }}
                                    </n-button>
                                </template>
                                {{ $t('use_this') }}
                            </n-tooltip>
                        </template>
                        <Customupload ref="CustomuploadRef" v-model:src="item.appListPic" :aspectRatio="3 / 1" @finish="finish" />
                    </n-form-item>
                </n-form-item-gi>
            </n-grid>
            <!-- <h1 class="mb-20 flex-y-center text-16 mt-15">{{ 'PC--' + item.languageName }}</h1> -->
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12">
                    <n-form-item
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('pc_main_image')}`,
                            trigger: ['input', 'blur'],
                        }"
                        class="w-33%"
                        :path="`activityImages.${index}.pcMainPic`"
                        :label="$t('pc_main')"
                        label-placement="top"
                        label-align="left">
                        <template #label v-if="['zh-CN', 'en-US'].includes(item.language)">
                            <span class="mr-10">{{ $t('pc_main') }}</span>
                            <n-tooltip>
                                <template #trigger>
                                    <n-button size="small" :disabled="!item.pcMainPic" type="info" @click="replaceIcon('pc', 'main', item)">
                                        {{ $t('fill') }}
                                    </n-button>
                                </template>
                                {{ $t('use_this') }}
                            </n-tooltip>
                        </template>
                        <Customupload ref="CustomuploadRef" v-model:src="item.pcMainPic" @finish="finish" />
                    </n-form-item>
                </n-form-item-gi>
                <n-form-item-gi :span="12">
                    <n-form-item
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('pc_list_image')}`,
                            trigger: ['input', 'blur'],
                        }"
                        class="w-33%"
                        :path="`activityImages.${index}.pcListPic`"
                        :label="$t('pc_main')"
                        label-placement="top"
                        label-align="left">
                        <template #label v-if="['zh-CN', 'en-US'].includes(item.language)">
                            <span class="mr-10">{{ $t('pc_list') }}</span>
                            <n-tooltip>
                                <template #trigger>
                                    <n-button size="small" :disabled="!item.pcListPic" type="info" @click="replaceIcon('pc', 'list', item)">
                                        {{ $t('fill') }}
                                    </n-button>
                                </template>
                                {{ $t('use_this') }}
                            </n-tooltip>
                        </template>
                        <Customupload ref="CustomuploadRef" v-model:src="item.pcListPic" :aspectRatio="3 / 1" @finish="finish" />
                    </n-form-item>
                </n-form-item-gi>
            </n-grid>
        </n-card>
    </CustomForm>
</template>
