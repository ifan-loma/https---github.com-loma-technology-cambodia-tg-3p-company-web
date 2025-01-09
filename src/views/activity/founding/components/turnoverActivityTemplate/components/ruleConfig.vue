<script lang="tsx" setup>
    import { useLoading } from '@/hooks';
    import { useUserStore } from '@/store';
    import { FormRules, NButton, NInputNumber, NSelect, NSpace, type DataTableColumns } from 'naive-ui';

    const merchantInfo = computed(() => useUserStore().getMechantInfo) as any;
    const { loading } = useLoading();
    interface Props {
        curItemdetail: any;
        gameVenueList: any;
        levelList: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
        (e: 'ruleFormRefValidateResult', val: any): void;
    }
    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const formRef = ref<any>(null);
    const params = ref({
        vipLevelId: null,
        activeVenues: [] as any[],
        incentives: [] as any[],
        incentiveMethods: 0,
    });
    const rules: FormRules = {
        vipLevelId: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        activeVenues: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
    };

    const columns: DataTableColumns<any> = [
        {
            title: t('level'),
            key: 'level',
            width: 100,
            align: 'center',
        },
        {
            title: t('limited_principal') + `(${merchantInfo.value.symbol})`,
            key: 'amount',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.amount} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('gift_amount') + `(${merchantInfo.value.symbol})`,
            key: 'ratio',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.ratio} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('bonus_coding'),
            key: 'magnification',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.magnification} show-button={false} min={0}></NInputNumber>;
            },
        },
    ];

    const columns0: DataTableColumns<any> = [
        {
            title: t('level'),
            key: 'level',
            width: 100,
            align: 'center',
        },
        {
            title: t('Flowing_water') + `(${merchantInfo.value.symbol})`,
            key: 'amount',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.amount} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('gift_ratio'),
            key: 'ratio',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.ratio} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('bonus_coding'),
            key: 'magnification',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.magnification} show-button={false} min={0}></NInputNumber>;
            },
        },
    ];

    const updateParentData = () => {
        const venue = props.gameVenueList.find(venue => venue.gameVenueId === params.value.activeVenues);
        if (venue) {
            const activeVenues = [
                {
                    activityPlatformId: params.value.activeVenues,
                    gameVenueName: venue.gameVenueName,
                    gameVenueCode: venue.gameVenueCode,
                    categoryId: venue.gameCategoryId,
                    categoryName: venue.gameCategory,
                },
            ];
            const data = {
                activeTemplateRule: { ...params.value, activeVenues: activeVenues },
            };

            emit('update:data', data, 'rule');
            exposeFormRefValidateResult();
        }
    };
    const generateParamsArray = () => {
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.activeTemplateRule[key];
            }
            const activityPlatformId = params.value.activeVenues.length ? params.value.activeVenues[0].activityPlatformId : null;
            params.value.activeVenues = activityPlatformId;
        }
    };
    generateParamsArray();

    const addRow = () => {
        formRef.value?.validate().then(() => {
            params.value.incentives.push({
                level: params.value.incentives.length + 1,
                ratio: 10 * (params.value.incentives.length + 1),
                magnification: 1 * (params.value.incentives.length + 1),
                amount: 1000 * (params.value.incentives.length + 1),
                entryFee: 10 * (params.value.incentives.length + 1),
            });
        });
    };

    watch(() => params.value, updateParentData, { deep: true });

    const exposeFormRefValidateResult = async () => {
        await formRef.value?.validate((valid: any) => {
            emit('ruleFormRefValidateResult', {
                validResult: !valid, //表单验证结果
                typeKey: 'rule', //对应组件的标识
            });
        });
    };

    defineExpose({
        exposeFormRefValidateResult,
    });
</script>

<template>
    <n-card>
        <n-form ref="formRef" :model="params" :rules="rules">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('event_venue')" :required="true" path="activeVenues">
                    <n-select v-model:value="params.activeVenues" :options="gameVenueList" label-field="gameVenueName" value-field="gameVenueId" />
                </n-form-item-gi>
                <n-form-item-gi :span="10" :label="$t('vip_level_requirements')" :required="true" path="vipLevelId">
                    <n-select v-model:value="params.vipLevelId" :options="levelList" label-field="vipLevelName" value-field="id" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('gift_form')" :required="true">
                    <n-radio-group v-model:value="params.incentiveMethods">
                        <n-space>
                            <n-radio :value="0">{{ $t('proportional_amount') }}</n-radio>
                            <n-radio :value="1">{{ $t('fixed_amount') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-space class="mb-10">
                <n-button @click="addRow" type="info" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('add') }}
                </n-button>
                <template v-if="params.incentiveMethods">
                    <CustomdataTable min-height="550" :columns="columns" :data="params.incentives" />
                </template>
                <template v-else>
                    <CustomdataTable min-height="550" :columns="columns0" :data="params.incentives" />
                </template>
            </n-space>
        </n-form>
    </n-card>
</template>
