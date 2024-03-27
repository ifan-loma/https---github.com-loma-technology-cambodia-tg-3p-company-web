<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import addEditModal from './component/addEditModal.vue';
    import { useLangStore } from '@/store';
    import { useCustomForm, useParams, useLoading } from '@/hooks';

    interface Props {
        curItemdetail: any;
        gameVenueList: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { loading, setLoading } = useLoading();

    const { t } = useI18n();
    const langStore = useLangStore();
    const PARAMS = {
        loginCnt: 0,
        costAmount: 0,
        freeLotteryRatio: 0,
    };

    const { formRef, validate } = useCustomForm();
    const { params } = useParams<any>(PARAMS);
    const awardData = ref([]);
    const showModel = ref(false);
    const curItemAwardDetail = ref({});

    const index = ref(null);

    const handleShowModal = (row = {}, currIndex = null) => {
        index.value = currIndex;
        curItemAwardDetail.value = row;
        showModel.value = true;
    };
    const rules: FormRules = {
        loginCnt: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'] }],
        costAmount: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'] }],
        freeLotteryRatio: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'] }],
    };
    const columns = computed(() => {
        const index = [
            {
                title: t('位置'),
                key: '',
                width: 60,
                align: 'center',
                render(row, index) {
                    return <NSpace justify="center">{index + 1}</NSpace>;
                },
            },
        ];
        const dynamicColumns = langStore.getlanguageLabel?.map(item => {
            return {
                title: t(item.languageName) + ' ' + t('标题'),
                key: item.langCode,
                align: 'center',
                width: 150,
                ellipsis: {
                    tooltip: true,
                },
                render(row: any) {
                    const languageDetails = row.awardNames.find(detail => detail.language === item.langCode);
                    return <NSpace justify="center">{languageDetails ? languageDetails.detail : '-'}</NSpace>;
                },
            };
        });
        const actions = [
            {
                title: t('奖品类型'),
                key: 'awardType',
                width: 150,
                align: 'center',
                render(row) {
                    return row.awardType == 1 ? <NTag type="info">{t('奖金')}</NTag> : <NTag type="success">{t('VIP流水')}</NTag>;
                },
            },
            {
                title: t('奖品图片'),
                key: 'fileUrl',
                width: 200,
                align: 'center',
                render(row) {
                    return <CustomImage src={row.image}></CustomImage>;
                },
            },
            {
                title: t('金额'),
                key: 'amount',
                width: 150,
                align: 'center',
            },
            {
                title: t('免费转中奖概率权重'),
                key: 'freeWinRatio',
                width: 150,
                align: 'center',
            },
            {
                title: t('超级转中奖概率权重'),
                key: 'superWinRatio',
                width: 150,
                align: 'center',
            },
            {
                title: t('操作'),
                key: 'index',
                align: 'center',
                width: 100,
                fixed: 'right',
                render(row, index) {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('编辑')}
                                icon="ant-design:edit-outlined"
                                type="info"
                                onClick={() => handleShowModal(row, index)}
                                auth="edit"
                            />
                        </NSpace>
                    );
                },
            },
        ];
        return [...index, ...dynamicColumns, ...actions] as DataTableColumns<any>;
    });

    const updateAwardCos = (childData: any) => {
        if (index.value !== null) {
            awardData.value[index] = childData;
        } else {
            awardData.value.push(childData);
        }
        updateParentData();
    };
    const updateParentData = () => {
        const ruleData = {
            hotWheelRule: { ...params.value, awardCos: [...awardData.value] },
        };
        emit('update:data', ruleData, 'rule');
    };
    const generateParamsArray = () => {
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.hotWheelRule[key];
            }
            awardData.value = props.curItemdetail.hotWheelRule.awardCos.length ? [...props.curItemdetail.hotWheelRule.awardCos] : [];
        }
    };

    defineExpose({
        validate,
    });

    generateParamsArray();
    // const handleCurrentItem = (item: any) => {
    //     curItemAwardDetail.value = {};
    //     showModel.value = true;
    // };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-100% h-100%">
        <CustomForm ref="formRef" :model="params" :rules="rules">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('免费转')" :required="true" path="loginCnt" @change="updateParentData">
                    <n-input-group>
                        <n-input-group-label>{{ $t('登陆送') }}</n-input-group-label>
                        <CustomInput v-model:value="params.loginCnt" :placeholder="$t('站点名称')" :style="{ width: '33%' }" />
                        <n-input-group-label>{{ $t('次抽奖') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('超级转')" :required="true" path="costAmount" @change="updateParentData">
                    <n-input-group>
                        <n-input-group-label>{{ $t('没花费') }}</n-input-group-label>
                        <CustomInput v-model:value="params.costAmount" :placeholder="$t('站点名称')" :style="{ width: '33%' }" />
                        <n-input-group-label>{{ $t('元 送1次抽奖') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item-gi>
            </n-grid>
            <n-space class="mb-10">
                <n-button @click="handleShowModal()" type="info" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('添加') }}
                </n-button>
                <CustomdataTable min-height="350" :columns="columns" :data="awardData" :scroll-x="1200" />
            </n-space>
            <n-grid :cols="24" :x-gap="12" class="mt-20">
                <n-form-item-gi :span="10" :label="$t('免费转奖金打码倍率')" :required="true" @change="updateParentData" path="freeLotteryRatio">
                    <n-input-group>
                        <CustomInput v-model:value="params.freeLotteryRatio" :placeholder="$t('站点名称')" :style="{ width: '33%' }" />
                        <n-input-group-label>{{ $t('倍') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
        <addEditModal v-model:show="showModel" :curItemdetail="curItemAwardDetail" @update:data="updateAwardCos" />
    </n-card>
</template>

<style lang="scss" scoped></style>
