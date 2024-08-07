<!--
 * @Author: your name
 * @Date: 2024-08-01 11:35:33
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 15:32:44
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\activity\founding\components\commonTemplateComponents\contentConfig.vue
-->
<script lang="tsx" setup>
    import { postfindSysLanguageList } from '~/src/api';

    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const { t } = useI18n();
    const langList = ref<any[]>([]);
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const params = ref({ activeDetails: [] as any[] });
    const formItem = ref();
    const updateParentData = () => {
        emit('update:data', params.value, 'content');
    };

    const generateParamsArray = () => {
        if (props.curItemdetail.activeDetails) {
            params.value.activeDetails = langList.value.map((item: any) => {
                const curItemDetail = props.curItemdetail.activeDetails.find(cuurItem => cuurItem.language === item.languageCode);
                const detailsValue = curItemDetail ? curItemDetail.detail : '';
                return {
                    language: item.languageCode,
                    name: item.languageName,
                    detail: detailsValue,
                };
            });
        } else {
            params.value.activeDetails = langList.value.map((item: any) => {
                return {
                    language: item.languageCode,
                    name: item.languageName,
                    detail: '',
                };
            });
        }
    };

    const validate = async () => {
        const result = params.value.activeDetails.map(item => item.detail).filter(item => item);
        if (result.length === 0) {
            window.$message?.warning(t('请至少配置一种语言类型'));
            return Promise.reject();
        }
        return Promise.resolve();
    };

    watch(() => params.value, updateParentData, { deep: true });

    defineExpose({
        validate,
    });

    const getLang = async () => {
        const { datas } = await postfindSysLanguageList({});
        langList.value = datas || [];
        generateParamsArray();
    };

    onMounted(() => {
        getLang();
    });
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-100%">
        <n-form-item :required="true" :label="$t('APP端活动详情')" label-placement="left" ref="formItem"></n-form-item>
        <CustomForm :model="params">
            <template v-for="(item, index) in params.activeDetails" :key="index">
                <n-form-item :label="item.name" :path="`activeDetails[${index}].detail`">
                    <CustomEditor v-model:value="item.detail" />
                </n-form-item>
            </template>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
