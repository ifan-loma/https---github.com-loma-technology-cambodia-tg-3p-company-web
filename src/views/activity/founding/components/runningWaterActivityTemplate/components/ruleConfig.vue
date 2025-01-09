/** 流水活动 */
<script lang="tsx" setup>
    import { useUserStore } from '@/store';
    import { FormRules, NButton, NInput, NInputNumber, NSelect, NSpace, type DataTableColumns } from 'naive-ui';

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
    const formRef = ref<any>(null);
    const params = ref({
        vipLevelId: null,
        activeVenues: [] as any[],
        incentives: [] as any[],
        openConditionType: 1,
        openConditionValue: '',
    });
    const rules: FormRules = {
        vipLevelId: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        activeVenues: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
    };
    function generateOutputString(n: any): string {
        if (!n.bonusRatio) {
            const outputArray = Array(n.numberOfPrizewinners).fill(10);
            return outputArray.join(',');
        } else {
            return n.bonusRatio;
        }
    }

    function updateValue(e, i) {
        params.value.incentives[i].bonusRatio = e;
    }

    const columns: DataTableColumns<any> = [
        {
            title: t('serial_number'),
            key: 'level',
            width: 80,
            align: 'center',
        },
        {
            title: t('limited_principal') + `(${merchantInfo.value?.symbol})`,
            key: 'amount',
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.amount} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('registration_fee') + `(${merchantInfo.value?.symbol})`,
            key: 'entryFee',
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.entryFee} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('bonus_coding'),
            key: 'magnification',
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.magnification} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('number_of_prize'),
            key: 'numberOfPrizewinners',
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.numberOfPrizewinners} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('gift_ratio'),
            key: 'bonusRatio',
            align: 'center',
            render(row: any, index: number) {
                row.bonusRatio = generateOutputString(row);
                return <NInput v-model:value={row.bonusRatio} show-button={false} onInput={e => updateValue(e, index)}></NInput>;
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
        params.value.incentives.push({
            level: params.value.incentives.length + 1,
            magnification: 1 * (params.value.incentives.length + 1),
            amount: 1000 * (params.value.incentives.length + 1),
            entryFee: 10 * (params.value.incentives.length + 1),
            enrolmentRewards: 20 * (params.value.incentives.length + 1),
            numberOfPrizewinners: 1 * (params.value.incentives.length + 1),
            // bonusRatio: generateOutputString(params.value.incentives['numberOfPrizewinners'][params.value.incentives.length - 1]),
            bonusRatio: 0,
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
            <n-grid :cols="3">
                <n-form-item-gi :label="$t('event_venue')" :required="true" path="activeVenues">
                    <n-select
                        v-model:value="params.activeVenues"
                        :options="gameVenueList"
                        label-field="gameVenueName"
                        value-field="gameVenueId"
                        class="w-180" />
                </n-form-item-gi>
                <n-form-item-gi :label="$t('vip_level_requirements')" :required="true" path="vipLevelId">
                    <n-select v-model:value="params.vipLevelId" :options="levelList" value-field="id" label-field="vipLevelName" class="w-180" />
                </n-form-item-gi>
                <n-form-item-gi :label="$t('activation_conditions')" :required="true">
                    <n-radio-group v-model:value="params.openConditionType">
                        <n-space>
                            <n-radio :value="1">{{ $t('open_upon') }}</n-radio>
                            <n-radio :value="2">{{ $t('required_number') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                    <n-input-number v-show="params.openConditionType === 2" v-model:value="params.openConditionValue" :showButton="false" />
                </n-form-item-gi>
            </n-grid>
            <n-space class="mb-10">
                <n-button @click="addRow" type="info">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('add') }}
                </n-button>

                <CustomdataTable min-height="550" :columns="columns" :data="params.incentives" />
            </n-space>
        </n-form>
    </n-card>
</template>
