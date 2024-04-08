<script lang="tsx" setup>
    import { useCustomForm } from '@/hooks';

    import { useLangStore } from '@/store';
    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }
    const { formRef, validate } = useCustomForm();

    const langStore = useLangStore();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const params = ref({ activeDetails: [] as any[] });
    const updateParentData = () => {
        emit('update:data', params.value, 'content');
    };
    const generateParamsArray = () => {
        if (props.curItemdetail.activeDetails) {
            params.value.activeDetails = langStore.getlanguageLabel.map(item => {
                const curItemDetail = props.curItemdetail.activeDetails.find(cuurItem => cuurItem.language === item.langCode);
                const detailsValue = curItemDetail ? curItemDetail.detail : '';

                return {
                    language: item.langCode,
                    name: item.languageName,
                    detail: detailsValue,
                };
            });
        } else {
            params.value.activeDetails = langStore.getlanguageLabel.map(item => {
                return {
                    language: item.langCode,
                    name: item.languageName,
                    detail: '',
                };
            });
        }
    };
    generateParamsArray();

    watch(() => params.value, updateParentData, { deep: true });

    defineExpose({
        validate,
    });
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-100%">
        <h1 class="mb-20 flex-y-center text-14">
            {{ $t('APP端活动详情') }}
        </h1>
        <CustomForm ref="formRef" :model="params">
            <template v-for="(item, index) in params.activeDetails" :key="index">
                <n-form-item
                    :label="item.name"
                    :required="true"
                    :path="`activeDetails[${index}].detail`"
                    :rule="{
                        required: true,
                        message: `${$t('请输入正文')}`,
                    }">
                    <CustomEditor v-model:value="item.detail" @change="validate" />
                </n-form-item>
            </template>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
