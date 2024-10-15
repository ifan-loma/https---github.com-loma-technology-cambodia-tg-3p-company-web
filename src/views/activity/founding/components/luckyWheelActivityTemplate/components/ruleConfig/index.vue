<script lang="tsx" setup>
    import { CustomImage, IconButton, TheIcon } from '@/components/custom/index';
    import { useCustomForm, useParams } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { NButton, NSpace, NTag, type FormRules } from 'naive-ui';
    import addEditModal from './component/addEditModal.vue';
    import { useUserStore } from '@/store';

    const merchantInfo = computed(() => useUserStore().getMechantInfo);
    interface Props {
        curItemdetail: any;
        languageList: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const PARAMS = {
        loginCnt: 0,
        costAmount: 0,
        freeLotteryRatio: 0,
        awardCos: [],
    };

    const { formRef, validate } = useCustomForm();
    const { params } = useParams<any>(PARAMS);
    const awardData = ref<any[]>([]);
    const showModel = ref(false);
    const curItemAwardDetail = ref({});

    const handleShowModal = (row: any) => {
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
                title: t('sort'),
                key: 'id',
                width: 60,
                align: 'center',
            },
        ];
        const dynamicColumns = props.languageList.map((item: any) => {
            return {
                title: item.languageName + ' ' + t('title'),
                key: item.languageCode,
                align: 'center',
                width: 150,
                render(row: any) {
                    return <NSpace justify="center">{row.awardNames.find((v: any) => v.language === item.languageCode)?.detail}</NSpace>;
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
                render(row: any) {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('edit')}
                                icon="ant-design:edit-outlined"
                                type="info"
                                onClick={() => handleShowModal(row)}
                                auth="edit"
                            />
                        </NSpace>
                    );
                },
            },
        ];
        return [...index, ...dynamicColumns, ...actions] as any;
    });

    const updateAwardCos = (row: any) => {
        if (row.id) {
            awardData.value[row.id - 1] = cloneDeep(row);
        } else {
            row.id = awardData.value.length + 1;
            awardData.value.push(cloneDeep(row));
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
                params.value[key] = props.curItemdetail.hotWheelRule[key] || null;
            }
            props.curItemdetail.hotWheelRule.awardCos.map((v: any, index: number) => {
                v.id = index + 1;
            });
            awardData.value = props.curItemdetail.hotWheelRule.awardCos.length ? [...props.curItemdetail.hotWheelRule.awardCos] : [];
            console.log(awardData.value);
        }
    };

    watch(() => params.value, updateParentData, { deep: true });

    defineExpose({
        validate,
    });

    generateParamsArray();
</script>

<template>
    <n-card>
        <CustomForm ref="formRef" :model="params" :rules="rules">
            <n-grid :cols="2">
                <n-form-item-gi :label="$t('free_spin')" path="loginCnt">
                    <n-input-group>
                        <n-input-number v-model:value="params.loginCnt" :min="0" :show-button="false" class="text-center">
                            <template #prefix>{{ $t('login_bonus') }}</template>
                            <template #suffix>{{ $t('next_draw') }}</template>
                        </n-input-number>
                    </n-input-group>
                </n-form-item-gi>
                <n-form-item-gi :label="$t('free_spin_bonus')" path="freeLotteryRatio">
                    <n-input-group>
                        <n-input-number v-model:value="params.freeLotteryRatio" clearable min="0" />
                        <n-input-group-label>{{ $t('times') }}</n-input-group-label>
                    </n-input-group>
                </n-form-item-gi>
            </n-grid>

            <n-form-item :label="$t('super_spin')" path="costAmount">
                <n-input-group>
                    <n-input-number v-model:value="params.costAmount" clearable :min="0" class="text-center">
                        <template #prefix>{{ $t('for_every') }}{{ merchantInfo.symbol }}</template>
                        <template #suffix>{{ $t('yuan_gives') }}</template>
                    </n-input-number>
                </n-input-group>
            </n-form-item>
            <n-space class="mb-10">
                <n-button @click="handleShowModal({})" type="info">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('add') }}
                </n-button>
                <CustomdataTable min-height="350" :columns="columns" :data="awardData" :scroll-x="1200" />
            </n-space>
        </CustomForm>
        <addEditModal v-model:show="showModel" :languageList="languageList" :curItemdetail="curItemAwardDetail" @update:data="updateAwardCos" />
    </n-card>
</template>
