<script lang="tsx" setup>
    import { useCustomForm } from '@/hooks';
    import { FormRules, NButton, NInputNumber, NSelect, NSpace, type DataTableColumns } from 'naive-ui';

    interface Props {
        curItemdetail: any;
        gameVenueList: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }
    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { formRef, validate } = useCustomForm();
    const params = ref({
        vipLevel: null,
        activeVenues: [] as any[],
        incentives: [] as any[],
        openConditionType: 1,
        openConditionValue: '',
    });
    const rules: FormRules = {
        vipLevel: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        activeVenues: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
    };
    const vipLevelList = [
        { value: 0, label: 'VIP0' },
        { value: 1, label: 'VIP1' },
        { value: 2, label: 'VIP2' },
        { value: 3, label: 'VIP3' },
        { value: 4, label: 'VIP4' },
        { value: 5, label: 'VIP5' },
        { value: 6, label: 'VIP6' },
        { value: 7, label: 'VIP7' },
        { value: 8, label: 'VIP8' },
        { value: 9, label: 'VIP9' },
        { value: 10, label: 'VIP10' },
    ];
    function generateOutputString(n: number): string {
        const outputArray = Array(n).fill(10);
        return outputArray.join(',');
    }

    function updateValue(e, i) {
        params.value.incentives[i].bonusRatio = e;
    }
    const columns: DataTableColumns<any> = [
        {
            title: t('level'),
            key: 'vipLevel',
            width: 100,
            align: 'center',
        },
        {
            title: t('limited_principal'),
            key: 'amount',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.amount} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('registration_fee'),
            key: 'entryFee',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.entryFee} show-button={false} min={0}></NInputNumber>;
            },
        },
        // {
        //     title: t('registration_reward'),
        //     key: 'enrolmentRewards',
        //     width: 200,
        //     align: 'center',
        //     render(row: any) {
        //         return <NInputNumber v-model:value={row.enrolmentRewards} show-button={false}></NInputNumber>;
        //     },
        // },
        {
            title: t('bonus_coding'),
            key: 'magnification',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.magnification} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('number_of_prize'),
            key: 'numberOfPrizewinners',
            width: 200,
            align: 'center',
            render(row: any) {
                row.bonusRatio = generateOutputString(row.numberOfPrizewinners);
                return <NInputNumber v-model:value={row.numberOfPrizewinners} show-button={false} min={0}></NInputNumber>;
            },
        },
        {
            title: t('gift_ratio'),
            key: 'bonusRatio',
            width: 200,
            align: 'center',
            render(row: any, index: number) {
                return <NInputNumber v-model:value={row.bonusRatio} show-button={false} onInput={e => updateValue(e, index)} min={0}></NInputNumber>;
            },
        },
    ];

    const updateParentData = () => {
        const venue = props.gameVenueList.find(venue => venue.id === params.value.activeVenues);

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
            vipLevel: params.value.incentives.length + 1,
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

    defineExpose({
        validate,
    });
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1400 h-100%">
        <CustomForm ref="formRef" :model="params" :rules="rules">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('event_venue')" :required="true" path="activeVenues">
                    <n-select v-model:value="params.activeVenues" :options="gameVenueList" label-field="gameVenueName" value-field="id" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('vip_level_requirements')" :required="true" path="vipLevel">
                    <n-select v-model:value="params.vipLevel" :options="vipLevelList" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('activation_conditions')" :required="true">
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
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
