<script lang="tsx" setup>
    import { useCustomForm } from '@/hooks';
    import { queryLangeageList } from '~/src/api';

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

    const languageList = ref<any[]>([]);

    const generateParamsArray = () => {
        if (props.curItemdetail?.activeDetails.length > 0) {
            params.value.activeDetails = languageList.value.map((item: any) => {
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
            params.value.activeDetails = languageList.value.map((item: any) => {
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

    defineExpose({
        validate,
    });

    onMounted(async () => {
        try {
            const { datas } = await queryLangeageList({});
            languageList.value = datas || [];
            generateParamsArray();
        } catch (err) {
            console.error(err);
        }
    });

    const readonly = ref(false);
    const getEditorData = (val: string, index: number) => {
        params.value.activeDetails[index].detail = val;
    };
</script>

<template>
    <CustomForm :model="params" ref="formRef">
        <template v-for="(item, index) in params.activeDetails" :key="index">
            <n-card class="mb-15">
                <template #header>
                    <div class="flex items-center my-15">
                        <n-avatar :src="item.languageIcon" size="small" round />
                        <span class="ml-8 font-700">{{ item.languageName }}</span>
                    </div>
                </template>
                <n-form-item
                    :label="$t('activity_details')"
                    :path="`activeDetails[${index}].detail`"
                    :rule="{
                        required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                        message: `${item.languageName}${$t('activity_details_cannot')}`,
                        trigger: ['input', 'blur'],
                    }">
                    <CustomEditor :richData="item.detail" @getData="value => getEditorData(value, index)" :readonly="readonly" />
                </n-form-item>
            </n-card>
        </template>
    </CustomForm>
</template>

<style lang="scss" scoped>
    :deep(.w-e-full-screen-container) {
        z-index: 9999 !important;
    }
</style>
