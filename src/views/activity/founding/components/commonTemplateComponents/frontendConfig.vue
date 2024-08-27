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

    const generateParamsArray = () => {
        if (props.curItemdetail?.activityImages.length > 0) {
            params.value.activityImages = languageList.value.map((item: any) => {
                const curItemDetail = props.curItemdetail.activityImages.find((curItem: any) => curItem.language === item.languageCode);
                console.log();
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
            <p class="text-12 color-#d03030">*{{ $t('请上传图片！支持png,jpg,图片大小不超过1M') }}</p>
            <p class="text-12 color-#d03030">*{{ $t('APP主图的比例为1:1') }}</p>
            <p class="text-12 color-#d03030">*{{ $t('APP列表图的比例为3:1') }}</p>
        </div>
        <n-card v-for="(item, index) in params.activityImages" :key="index" class="mb-25 w-1000">
            <h1 class="mb-20 flex-y-center text-16">{{ 'APP--' + item.languageName }}</h1>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi
                    :span="12"
                    :label="$t('APP主图')"
                    :path="`activityImages.${index}.appMainPic`"
                    :rule="{
                        required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                        message: `${item.languageName}${$t('APP主图不能为空')}`,
                        trigger: ['input', 'blur'],
                    }">
                    <Customupload v-model:src="item.appMainPic" @finish="finish" />
                </n-form-item-gi>
                <n-form-item-gi
                    :span="12"
                    :label="$t('APP列表图')"
                    :path="`activityImages.${index}.appListPic`"
                    :rule="{
                        required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                        message: `${item.languageName}${$t('APP列表图不能为空')}`,
                        trigger: ['change'],
                    }">
                    <Customupload v-model:src="item.appListPic" :aspectRatio="3 / 1" @finish="finish" />
                </n-form-item-gi>
            </n-grid>
            <h1 class="mb-20 flex-y-center text-16 mt-15">{{ 'PC--' + item.languageName }}</h1>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi
                    :span="12"
                    :label="$t('PC主图')"
                    :path="`activityImages.${index}.pcMainPic`"
                    :rule="{
                        required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                        message: `${item.languageName}${$t('APP列表图不能为空')}`,
                        trigger: ['change'],
                    }">
                    <Customupload v-model:src="item.pcMainPic" @finish="finish" />
                </n-form-item-gi>
                <n-form-item-gi
                    :span="12"
                    :label="$t('PC列表图')"
                    :path="`activityImages.${index}.pcListPic`"
                    :rule="{
                        required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                        message: `${item.languageName}${$t('APP列表图不能为空')}`,
                        trigger: ['change'],
                    }">
                    <Customupload v-model:src="item.pcListPic" @finish="finish" />
                </n-form-item-gi>
            </n-grid>
        </n-card>
    </CustomForm>
</template>
