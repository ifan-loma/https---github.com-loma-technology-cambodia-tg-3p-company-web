<script lang="tsx" setup>
    import { useUserStore } from '@/store';
    import { FormRules, NButton, NInputNumber, NSelect, NSpace, type DataTableColumns } from 'naive-ui';

    const merchantInfo = computed(() => useUserStore().getMechantInfo) as any;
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
    const selectAllGameVenues = ref(false);

    const formRef = ref<any>(null);
    const params = ref({
        vipLevelId: null,
        incentiveMethods: 0,
        activeVenues: [] as any[],
        incentives: [] as any[],
    });

    const rules: FormRules = {
        vipLevelId: [{ required: true, message: t('please_select_vip'), trigger: ['blur', 'change'], type: 'number' }],
        activeVenues: [{ required: true, message: t('please_select_activity'), trigger: ['change'], type: 'array' }],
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
            title: t('deposit_amount') + `(${merchantInfo.value.symbol})`,
            key: 'amount',
            align: 'center',
            width: 200,
            render(row: any) {
                return <NInputNumber v-model:value={row.amount} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('gift_ratio'),
            key: 'ratio',
            align: 'center',
            width: 200,
            render(row: any) {
                return <NInputNumber v-model:value={row.ratio} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('bonus_coding'),
            key: 'magnification',
            align: 'center',
            width: 200,
            render(row: any) {
                return <NInputNumber v-model:value={row.magnification} show-button={false} min={0}></NInputNumber>;
            },
        },
    ];

    const updateParentData = () => {
        const activeVenues = props.gameVenueList
            .filter(venue => params.value.activeVenues.includes(venue.gameVenueId))
            .map(venue => ({
                gameVenueName: venue.gameVenueName,
                gameVenueCode: venue.gameVenueCode,
                categoryId: venue.gameCategoryId,
                categoryName: venue.gameCategory,
                activityPlatformId: venue.gameVenueId,
            }));
        const data = {
            activeTemplateRule: { ...params.value, activeVenues: activeVenues },
        };

        emit('update:data', data, 'rule');
        exposeFormRefValidateResult();
    };
    const generateParamsArray = () => {
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.activeTemplateRule[key];
            }
            params.value.activeVenues = params.value.activeVenues.map(venue => venue.activityPlatformId);
            selectAllGameVenues.value = params.value.activeVenues.length == props.gameVenueList.length;
        }
    };
    generateParamsArray();

    const handleChange = () => {
        selectAllGameVenues.value = params.value.activeVenues.length === props.gameVenueList.length;
    };
    const toggleAllGameVenues = () => {
        if (selectAllGameVenues.value) {
            params.value.activeVenues = props.gameVenueList.map(venue => venue.gameVenueId);
        } else {
            params.value.activeVenues = [];
        }
    };

    const addRow = () => {
        params.value.incentives.push({
            level: params.value.incentives.length + 1,
            ratio: 10 * (params.value.incentives.length + 1),
            magnification: 1 * (params.value.incentives.length + 1),
            amount: 1000 * (params.value.incentives.length + 1),
            entryFee: 10 * (params.value.incentives.length + 1),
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
                <n-form-item-gi :span="20" :label="$t('event_venue')" path="activeVenues">
                    <n-checkbox-group v-model:value="params.activeVenues" @update:value="handleChange">
                        <n-space>
                            <n-checkbox v-for="venue in gameVenueList" :key="venue.id" :value="venue.gameVenueId">
                                {{ venue.gameVenueName }}
                            </n-checkbox>
                        </n-space>
                    </n-checkbox-group>
                </n-form-item-gi>
                <n-form-item-gi :span="4" :required="true">
                    <n-checkbox class="w-150" v-model:checked="selectAllGameVenues" @update:checked="toggleAllGameVenues">
                        {{ $t('select_all') }}
                    </n-checkbox>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('vip_level_requirements')" path="vipLevelId">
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
                <n-button @click="addRow" type="info">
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
