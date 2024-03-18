<script lang="tsx" setup>
    import { type DataTableColumns, type FormItemRule, type FormItemInst, NButton, NSpace, NInputNumber, NSelect, FormRules } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading, useGameVenueList } from '@/hooks';

    const { loading, setLoading } = useLoading();
    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }
    const { gameVenueList } = useGameVenueList();

    // const gameVenueListOptions = computed(() => {
    //     return [{ gameVenueNameCn: t('全选'), id: '' }, ...gameVenueList.value];
    // });
    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const indeterminate = ref(false);
    const { formRef } = useCustomForm();
    const params = ref({
        vipLevel: 0,
        incentiveMethods: 0,
        activeVenues: [],
    });
    const rules: FormRules = {
        vipLevel: [{ required: true, message: t('请输入IP'), trigger: ['blur', 'input'], type: 'number' }],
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
    const incentiveList = [
        { vipLevel: 1, ratio: 1, magnification: 1, amount: 222222 },
        { vipLevel: 2, ratio: 1, magnification: 1, amount: 222222 },
        { vipLevel: 3, ratio: 1, magnification: 1, amount: 222222 },
        { vipLevel: 4, ratio: 1, magnification: 1, amount: 222222 },
        { vipLevel: 5, ratio: 1, magnification: 1, amount: 222222 },
    ];

    const columns: DataTableColumns<any> = [
        {
            title: t('等级'),
            key: 'vipLevel',
            width: 200,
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
            title: t('赠送比例'),
            key: 'ratio',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.ratio} show-button={false}></NInputNumber>;
            },
        },
        {
            title: t('奖金打码倍率'),
            key: 'magnification',
            width: 200,
            align: 'center',
            render(row: any) {
                return <NInputNumber v-model:value={row.magnification} show-button={false}></NInputNumber>;
            },
        },
    ];
    const updateParentData = () => {
        emit('update:data', params.value, 'rule');
    };
    const selectAll = computed({
        get: () => params.value.activeVenues.length === gameVenueList.value.length,
        set: value => {
            if (value) {
                params.value.activeVenues = gameVenueList.value.map(item => item.id);
            } else {
                params.value.activeVenues = [];
            }
        },
    });

    const selectAllVenues = checked => {
        console.log('checked', checked);
        if (checked) {
            params.value.activeVenues = gameVenueList.value.map(item => item.id);
        } else {
            params.value.activeVenues = [];
        }
        console.log('vdfgdg', params.value);
    };
    const toggleSelectAll = () => {
        selectAll.value = !selectAll.value;
        selectAllVenues(selectAll.value);
    };
</script>

<template>
    {{ console.log('selectAll', selectAll) }}
    <n-card class="flex-1 p-5 max-w-1000 h-600">
        <CustomForm ref="formRef" :model="params" :rules="rules">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="24" :label="$t('活动场馆')" :required="true" path="ip">
                    <n-checkbox-group v-model:value="params.activeVenues" @change="updateParentData">
                        <n-checkbox v-model:checked="selectAll" @on-update="toggleSelectAll">
                            {{ $t('Select All') }}
                        </n-checkbox>
                        <n-space>
                            <n-checkbox v-for="item in gameVenueList" :key="item.id" :value="item.id">
                                {{ item.gameVenueNameCn }}
                            </n-checkbox>
                        </n-space>
                    </n-checkbox-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('VIP等级要求')" :required="true" path="ip">
                    <n-select v-model:value="params.vipLevel" :placeholder="$t(' 站点名称')" :options="vipLevelList" @change="updateParentData" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('赠送形式')" :required="true" path="vipLevel">
                    <n-radio-group v-model:value="params.incentiveMethods" name="vipLevel" path="vipLevel" @change="updateParentData">
                        <n-space>
                            <n-radio :value="0">{{ $t('比例金额') }}</n-radio>
                            <n-radio :value="1">{{ $t('固定金额') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-space class="mb-10">
                <n-button @click="postData" type="info" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('添加') }}
                </n-button>
                <CustomdataTable max-height="550" min-height="550" :columns="columns" :data="incentiveList" />
            </n-space>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
