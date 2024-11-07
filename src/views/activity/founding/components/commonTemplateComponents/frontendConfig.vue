<script lang="ts" setup>
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
        (e: 'ruleFormRefValidateResult', val: any): void;
    }

    const props = defineProps<{
        curItemdetail: any;
        languageList: any;
    }>();

    const emit = defineEmits<Emits>();

    const params = ref({
        activityImages: [] as any,
    });

    const formRef = ref<any>(null);

    const CustomuploadRef = ref();

    const generateParamsArray = () => {
        if (props.curItemdetail?.activityImages.length > 0) {
            params.value.activityImages = props.languageList.map((item: any) => {
                const curItemDetail = props.curItemdetail.activityImages.find((curItem: any) => curItem.language === item.languageCode);
                const appMainPic = curItemDetail ? curItemDetail.appMainPic : '';
                const appListPic = curItemDetail ? curItemDetail.appListPic : '';
                const pcMainPic = curItemDetail ? curItemDetail.pcMainPic : '';
                const pcListPic = curItemDetail ? curItemDetail.pcListPic : '';
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    languageIcon: item.languageIcon,
                    appMainPic: appMainPic,
                    appListPic: appListPic,
                    pcMainPic: pcMainPic,
                    pcListPic: pcListPic,
                };
            });
        } else {
            params.value.activityImages = props.languageList.map((item: any) => {
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    languageIcon: item.languageIcon,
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
        exposeFormRefValidateResult();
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

    const finish = () => {
        formRef.value?.validate([{ path: 'fileKey', trigger: 'blur' }]);
    };

    const exposeFormRefValidateResult = async () => {
        await formRef.value?.validate((valid: any) => {
            emit('ruleFormRefValidateResult', {
                validResult: !valid, //表单验证结果
                typeKey: 'frontend', //对应组件的标识
            });
        });
    };

    defineExpose({
        exposeFormRefValidateResult,
    });

    watchEffect(() => {
        generateParamsArray();
    });
</script>

<template>
    <n-form ref="formRef" :model="params">
        <div class="flex justify-between items-center mb-10">
            <div class="text-12 text-#ed1324">
                <p>*&nbsp;{{ $t('please_upload_an_image!') }}</p>
                <p>*&nbsp;APP{{ $t('the_aspect_ratio') }}</p>
                <p>*&nbsp;APP{{ $t('the_aspect') }}</p>
                <p>*&nbsp;PC{{ $t('the_aspect_three_ratio') }}</p>
                <p>*&nbsp;PC{{ $t('the_f_aspect') }}</p>
            </div>
            <n-button type="error" @click="clearImg">
                <template #icon>
                    <TheIcon icon="icon-park-outline:clear" />
                </template>
                {{ $t('one-click_clear') }}
            </n-button>
        </div>
        <n-card>
            <div v-for="(item, index) in params.activityImages" :key="index">
                <div class="flex items-center mb-15">
                    <n-avatar :src="item.languageIcon" round size="small" />
                    <div class="font-700 text-16 ml-8">{{ item.languageName }}</div>
                </div>
                <n-grid :cols="4" :x-gap="12">
                    <n-form-item-gi
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('app_main_image')}`,
                            trigger: ['input', 'blur'],
                        }"
                        :path="`activityImages.${index}.appMainPic`"
                        :label="$t('app_main')"
                        label-placement="top"
                        label-align="left">
                        <template #label v-if="['zh-CN', 'en-US'].includes(item.language)">
                            <div class="flex items-center">
                                <span class="mr-10">{{ $t('app_list') }}</span>
                                <n-tooltip>
                                    <template #trigger>
                                        <n-button size="small" :disabled="!item.appMainPic" type="info" @click="replaceIcon('app', 'main', item)">
                                            <template #icon>
                                                <TheIcon icon="icon-park-outline:fill" />
                                            </template>
                                            {{ $t('fill') }}
                                        </n-button>
                                    </template>
                                    {{ $t('use_this') }}
                                </n-tooltip>
                            </div>
                        </template>
                        <Customupload ref="CustomuploadRef" v-model:src="item.appMainPic" :aspectRatio="1 / 1" @finish="finish" />
                    </n-form-item-gi>
                    <n-form-item-gi
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('app_list_image')}`,
                            trigger: ['input', 'blur'],
                        }"
                        :path="`activityImages.${index}.appListPic`"
                        :label="$t('app_main')"
                        label-placement="top"
                        label-align="left">
                        <template #label v-if="['zh-CN', 'en-US'].includes(item.language)">
                            <div class="flex items-center">
                                <span class="mr-10">{{ $t('app_main') }}</span>
                                <n-tooltip>
                                    <template #trigger>
                                        <n-button size="small" :disabled="!item.appListPic" type="info" @click="replaceIcon('app', 'list', item)">
                                            <template #icon>
                                                <TheIcon icon="icon-park-outline:fill" />
                                            </template>
                                            {{ $t('fill') }}
                                        </n-button>
                                    </template>
                                    {{ $t('use_this') }}
                                </n-tooltip>
                            </div>
                        </template>
                        <Customupload ref="CustomuploadRef" v-model:src="item.appListPic" :aspectRatio="3 / 1" @finish="finish" />
                    </n-form-item-gi>
                    <n-form-item-gi
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('pc_main_image')}`,
                            trigger: ['input', 'blur'],
                        }"
                        :path="`activityImages.${index}.pcMainPic`"
                        :label="$t('pc_main')"
                        label-placement="top"
                        label-align="left">
                        <template #label v-if="['zh-CN', 'en-US'].includes(item.language)">
                            <div class="flex items-center">
                                <span class="mr-10">{{ $t('pc_list') }}</span>
                                <n-tooltip>
                                    <template #trigger>
                                        <n-button size="small" :disabled="!item.pcMainPic" type="info" @click="replaceIcon('pc', 'main', item)">
                                            <template #icon>
                                                <TheIcon icon="icon-park-outline:fill" />
                                            </template>
                                            {{ $t('fill') }}
                                        </n-button>
                                    </template>
                                    {{ $t('use_this') }}
                                </n-tooltip>
                            </div>
                        </template>
                        <Customupload ref="CustomuploadRef" v-model:src="item.pcMainPic" :aspectRatio="3 / 1" @finish="finish" />
                    </n-form-item-gi>
                    <n-form-item-gi
                        :rule="{
                            required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                            message: `${item.languageName}${$t('pc_list_image')}`,
                            trigger: ['input', 'blur'],
                        }"
                        :path="`activityImages.${index}.pcListPic`"
                        :label="$t('pc_main')"
                        label-placement="top"
                        label-align="left">
                        <template #label v-if="['zh-CN', 'en-US'].includes(item.language)">
                            <div class="flex items-center">
                                <span class="mr-10">{{ $t('pc_main') }}</span>
                                <n-tooltip>
                                    <template #trigger>
                                        <n-button size="small" :disabled="!item.pcListPic" type="info" @click="replaceIcon('pc', 'list', item)">
                                            <template #icon>
                                                <TheIcon icon="icon-park-outline:fill" />
                                            </template>
                                            {{ $t('fill') }}
                                        </n-button>
                                    </template>
                                    {{ $t('use_this') }}
                                </n-tooltip>
                            </div>
                        </template>
                        <Customupload ref="CustomuploadRef" v-model:src="item.pcListPic" :aspectRatio="5 / 1" @finish="finish" />
                    </n-form-item-gi>
                </n-grid>
                <n-divider v-if="params.activityImages.length - 1 !== index" />
            </div>
        </n-card>
    </n-form>
</template>
