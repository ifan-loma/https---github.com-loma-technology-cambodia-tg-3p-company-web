<script lang="tsx" setup>
    import { useCustomForm, useLangLabel } from '@/hooks';

    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const params = ref({ activeDetails: [] as any[] });

    const { formRef, validate } = useCustomForm();
    const updateParentData = () => {
        emit('update:data', params.value, 'content');
    };

    const { languageList } = useLangLabel();

    const generateParamsArray = () => {
        if (props.curItemdetail?.activeDetails.length > 0) {
            params.value.activeDetails = languageList.value.map((item: any) => {
                const curItemDetail = props.curItemdetail.activeDetails.find((curItem: any) => curItem.language === item.languageCode);
                const detailsValue = curItemDetail ? curItemDetail.detail : '';
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    detail: detailsValue,
                };
            });
        } else {
            params.value.activeDetails = languageList.value.map((item: any) => {
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    detail: '',
                };
            });
        }
    };

    watch(() => params.value, updateParentData, { deep: true });

    defineExpose({
        validate,
    });

    watch(
        () => props.curItemdetail,
        () => {
            generateParamsArray();
        },
        {
            immediate: true,
        },
    );

    const blur = () => {
        formRef.value?.validate([{ path: 'fileKey', trigger: 'blur' }]);
    };
</script>

<template>
    <n-card :title="$t('活动详情')" class="flex-1 p-5 max-w-1000 h-100%">
        <CustomForm :model="params" ref="formRef">
            <template v-for="(item, index) in params.activeDetails" :key="index">
                <n-form-item
                    :label="item.languageName"
                    :path="`activeDetails[${index}].detail`"
                    :rule="{
                        required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                        message: `${item.languageName}${$t('活动详情不能为空')}`,
                        trigger: ['input', 'blur'],
                    }">
                    <CustomEditor v-model:value="item.detail" @blur="blur" />
                </n-form-item>
            </template>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
