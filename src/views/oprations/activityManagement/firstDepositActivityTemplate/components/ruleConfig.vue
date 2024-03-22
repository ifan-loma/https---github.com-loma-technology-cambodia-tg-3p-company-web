<script lang="tsx" setup>
    import { type DataTableColumns, type FormItemRule, type FormItemInst, NButton, NSpace, NInputNumber, NSelect, FormRules } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';

    const { loading, setLoading } = useLoading();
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
    const selectAllGameVenues = ref(false);
    const params = ref({
        vipLevel: '',
        incentiveMethods: 0,
        activeVenues: [],
        incentives: [],
    });
    const rules: FormRules = {
        vipLevel: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'], type: 'number' }],
        activeVenues: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'], type: 'array' }],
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

    const columns: DataTableColumns<any> = [
        {
            title: t('等级'),
            key: 'vipLevel',
            width: 100,
            align: 'center',
        },
        {
            title: t('限定本金（¥）'),
            key: 'amount',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.amount} show-button={false}></NInputNumber>;
            },
        },
        {
            title: t('赠送金额 （¥）'),
            key: 'entryFee',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.entryFee} show-button={false}></NInputNumber>;
            },
        },
        {
            title: t('奖金打码倍率 （倍）'),
            key: 'magnification',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.magnification} show-button={false}></NInputNumber>;
            },
        },
    ];

    const columns0: DataTableColumns<any> = [
        {
            title: t('等级'),
            key: 'vipLevel',
            width: 100,
            align: 'center',
        },
        {
            title: t('限定本金（¥）'),
            key: 'amount',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.amount} show-button={false}></NInputNumber>;
            },
        },
        {
            title: t('赠送比例 （%）'),
            key: 'ratio',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.ratio} show-button={false}></NInputNumber>;
            },
        },
        {
            title: t('奖金打码倍率 （倍数）'),
            key: 'magnification',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.magnification} show-button={false}></NInputNumber>;
            },
        },
    ];

    const updateParentData = () => {
        console.log('params.value,', params.value.vipLevel);
        const activeVenues = props.gameVenueList
            .filter(venue => params.value.activeVenues.includes(venue.id))
            .map(venue => ({ activityPlatformId: venue.id, platformName: venue.gameVenueNameCn }));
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
            params.value.activeVenues = params.value.activeVenues.map(venue => venue.activityPlatformId);
            selectAllGameVenues.value = params.value.activeVenues.length == props.gameVenueList.length;
        }
    };
    generateParamsArray();

    const handleChange = () => {
        selectAllGameVenues.value = params.value.activeVenues.length === props.gameVenueList.length;
        updateParentData();
    };
    const toggleAllGameVenues = () => {
        if (selectAllGameVenues.value) {
            params.value.activeVenues = props.gameVenueList.map(venue => venue.id);
        } else {
            params.value.activeVenues = [];
        }
        updateParentData();
    };

    const addRow = () => {
        // params.value.incentives.length < 10
        params.value.incentives.push({
            vipLevel: params.value.incentives.length + 1,
            ratio: 10 * (params.value.incentives.length + 1),
            magnification: 1 * (params.value.incentives.length + 1),
            amount: 1000 * (params.value.incentives.length + 1),
            entryFee: 10 * (params.value.incentives.length + 1),
        });
        // : window.$message?.error('Cant add more than 10 rows');
    };

    defineExpose({
        validate,
    });
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-100%">
        <CustomForm ref="formRef" :model="params" :rules="rules">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="24" :label="$t('活动场馆')" :required="true" path="activeVenues">
                    <n-checkbox class="w-150" v-model:checked="selectAllGameVenues" @change="toggleAllGameVenues">{{ $t('全选') }}</n-checkbox>
                    <n-checkbox-group v-model:value="params.activeVenues" @update:value="handleChange">
                        <n-space>
                            <n-checkbox v-for="venue in gameVenueList" :key="venue.id" :value="venue.id">
                                {{ venue.gameVenueNameCn }}
                            </n-checkbox>
                        </n-space>
                    </n-checkbox-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('VIP等级要求')" :required="true" path="vipLevel">
                    <n-select
                        v-model:value="params.vipLevel"
                        :placeholder="$t(' 站点名称')"
                        :options="vipLevelList"
                        @update:value="updateParentData" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('赠送形式')" :required="true">
                    <n-radio-group v-model:value="params.incentiveMethods" @update:value="updateParentData">
                        <n-space>
                            <n-radio :value="0">{{ $t('比例金额') }}</n-radio>
                            <n-radio :value="1">{{ $t('固定金额') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-space class="mb-10">
                <n-button @click="addRow" type="info" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('添加') }}
                </n-button>
                <template v-if="params.incentiveMethods">
                    <CustomdataTable min-height="550" :columns="columns" :data="params.incentives" :remote="true" />
                </template>
                <template v-else>
                    <CustomdataTable min-height="550" :columns="columns0" :data="params.incentives" :remote="true" />
                </template>
            </n-space>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
