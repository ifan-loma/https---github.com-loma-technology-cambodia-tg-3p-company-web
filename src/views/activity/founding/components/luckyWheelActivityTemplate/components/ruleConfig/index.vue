<script lang="tsx" setup>
    import { CustomImage, IconButton, TheIcon } from '@/components/custom/index';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLangStore } from '@/store';
    import { NButton, NSpace, NTag, type DataTableColumns, type FormRules } from 'naive-ui';
    import addEditModal from './component/addEditModal.vue';

    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();
    const langStore = useLangStore();

    const PARAMS = {
        loginCnt: 0,
        costAmount: 0,
        freeLotteryRatio: 0,
    };

    const { formRef, validate } = useCustomForm();
    const { params } = useParams<any>(PARAMS);
    const awardData = ref<any[]>([]);
    const showModel = ref(false);
    const curItemAwardDetail = ref({});

    const index = ref<any>(null);

    const handleShowModal = (row = {}, currIndex = null) => {
        index.value = currIndex;
        curItemAwardDetail.value = row;
        showModel.value = true;
    };
    const rules: FormRules = {
        loginCnt: [{ type: 'number', required: true, message: t('please_enter'), trigger: ['blur', 'input'] }],
        costAmount: [{ type: 'number', required: true, message: t('please_enter'), trigger: ['blur', 'input'] }],
        freeLotteryRatio: [{ type: 'number', required: true, message: t('please_enter'), trigger: ['blur', 'input'] }],
    };
    const columns = computed(() => {
        const index = [
            {
                title: t('location'),
                key: '',
                width: 60,
                align: 'center',
                render(row, index) {
                    return <NSpace justify="center">{index + 1}</NSpace>;
                },
            },
        ];
        const dynamicColumns = langStore.getlanguageLabel?.map((item: any) => {
            return {
                title: t(item.languageName) + ' ' + t('title'),
                key: item.language,
                align: 'center',
                width: 150,
                ellipsis: {
                    tooltip: true,
                },
                render(row: any) {
                    const languageDetails = row.awardNames.find(detail => detail.language === item.languageCode);
                    return <NSpace justify="center">{languageDetails ? languageDetails.detail : '-'}</NSpace>;
                },
            };
        });
        const actions = [
            {
                title: t('prize_type'),
                key: 'awardType',
                width: 150,
                align: 'center',
                render(row) {
                    return row.awardType == 1 ? (
                        <NTag round type="info">
                            {t('bonus')}
                        </NTag>
                    ) : (
                        <NTag round type="success">
                            {t('vip_wagering')}
                        </NTag>
                    );
                },
            },
            {
                title: t('prize_image'),
                key: 'fileUrl',
                width: 200,
                align: 'center',
                render(row) {
                    return <CustomImage src={row.image}></CustomImage>;
                },
            },
            {
                title: t('amount'),
                key: 'amount',
                width: 150,
                align: 'center',
            },
            {
                title: t('free_transfer_winning'),
                key: 'freeWinRatio',
                width: 150,
                align: 'center',
            },
            {
                title: t('super_transfer_winning'),
                key: 'superWinRatio',
                width: 150,
                align: 'center',
            },
            {
                title: t('operation'),
                key: 'index',
                align: 'center',
                width: 100,
                fixed: 'right',
                render(row, index) {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('edit')}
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
        console.log(childData);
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
                params.value[key] = props.curItemdetail.hotWheelRule[key] || null;
            }
            awardData.value = props.curItemdetail.hotWheelRule.awardCos.length ? [...props.curItemdetail.hotWheelRule.awardCos] : [];
        }
    };

    watch(() => params.value, updateParentData, { deep: true });

    defineExpose({
        validate,
    });

    generateParamsArray();
</script>

<template>
    <n-card class="flex-1 p-5 max-w-100% h-100%">
        <CustomForm ref="formRef" :model="params" :rules="rules">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('free_spin')" :required="true" path="loginCnt">
                    <n-input-group>
                        <n-input-group-label>{{ $t('login_bonus') }}</n-input-group-label>
                        <n-input-number v-model:value="params.loginCnt" clearable :min="0" />
                        <n-input-group-label>{{ $t('next_draw') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('super_spin')" :required="true" path="costAmount">
                    <n-input-group>
                        <n-input-group-label>{{ $t('for_every') }}</n-input-group-label>
                        <n-input-number v-model:value="params.costAmount" clearable :min="0" />
                        <n-input-group-label>{{ $t('yuan_gives') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item-gi>
            </n-grid>
            <n-space class="mb-10">
                <n-button @click="handleShowModal()" type="info">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('add') }}
                </n-button>
                <CustomdataTable min-height="350" :columns="columns" :data="awardData" :scroll-x="1200" />
            </n-space>
            <n-grid :cols="24" :x-gap="12" class="mt-20">
                <n-form-item-gi :span="10" :label="$t('free_spin_bonus')" :required="true" path="freeLotteryRatio">
                    <n-input-group>
                        <n-input-number v-model:value="params.freeLotteryRatio" clearable />
                        <n-input-group-label>{{ $t('times') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
        <addEditModal v-model:show="showModel" :curItemdetail="curItemAwardDetail" @update:data="updateAwardCos" />
    </n-card>
</template>

<style lang="scss" scoped></style>
