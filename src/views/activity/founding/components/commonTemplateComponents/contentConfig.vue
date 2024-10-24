<script lang="tsx" setup>
    interface Props {
        curItemdetail: any;
        languageList: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
        (e: 'ruleFormRefValidateResult', val: any): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const params = ref({ activeDetails: [] as any[] });
    const formRef = ref<any>(null);

    const updateParentData = () => {
        emit('update:data', params.value, 'content');
        exposeFormRefValidateResult();
    };

    const generateParamsArray = () => {
        if (props.curItemdetail?.activeDetails.length > 0) {
            params.value.activeDetails = props.languageList.map((item: any) => {
                const curItemDetail = props.curItemdetail.activeDetails.find((curItem: any) => curItem.language === item.languageCode);
                const detailsValue = curItemDetail ? curItemDetail.detail : '';
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    languageIcon: item.languageIcon,
                    detail: detailsValue,
                };
            });
        } else {
            params.value.activeDetails = props.languageList.map((item: any) => {
                return {
                    language: item.languageCode,
                    languageName: item.languageName,
                    languageIcon: item.languageIcon,
                    detail: '',
                };
            });
        }
    };

    watch(() => params.value, updateParentData, { deep: true });

    const readonly = ref(false);

    const getEditorData = (val: string, index: number) => {
        params.value.activeDetails[index].detail = val;
    };

    watchEffect(() => {
        generateParamsArray();
    });

    const exposeFormRefValidateResult = async () => {
        await formRef.value?.validate((valid: any) => {
            emit('ruleFormRefValidateResult', {
                validResult: !valid, //表单验证结果
                typeKey: 'content', //对应组件的标识
            });
        });
    };

    defineExpose({
        exposeFormRefValidateResult,
    });
</script>

<template>
    <n-form :model="params" ref="formRef">
        <template v-for="(item, index) in params.activeDetails" :key="index">
            <n-card>
                <template #header>
                    <div class="flex items-center mN-10">
                        <n-avatar :src="item.languageIcon" size="small" round />
                        <span class="ml-8 font-700">{{ item.languageName }}</span>
                    </div>
                </template>
                <n-form-item
                    :label="$t('activity_details')"
                    :path="`activeDetails[${index}].detail`"
                    :rule="{
                        required: false,
                        message: `${item.languageName}${$t('activity_details_cannot')}`,
                        trigger: ['input', 'blur'],
                    }">
                    <CustomEditor :richData="item.detail" @getData="value => getEditorData(value, index)" :readonly="readonly" />
                </n-form-item>
            </n-card>
        </template>
    </n-form>
</template>

<style lang="scss" scoped>
    :deep(.w-e-full-screen-container) {
        z-index: 9999 !important;
    }
</style>
