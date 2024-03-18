<script lang="tsx" setup>
    import { type DataTableColumns, type FormItemRule, type FormItemInst, NButton, NSpace, NInputNumber, NSelect, FormRules } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';

    const { loading, setLoading } = useLoading();
    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const formData = ref(props.curItemdetail);

    const { formRef, submit } = useCustomForm();

    const rules: FormRules = {
        ip: [
            { required: true, message: t('请输入IP'), trigger: ['blur', 'input'] },
            { pattern: /^(\d{1,3}\.){3}\d{1,3}$/, message: t('IP格式不正确'), trigger: 'blur' },
        ],
    };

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
        emit('update:data', formData.value, 'rule');
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-600">
        <CustomForm ref="formRef" :model="formData" :rules="rules">
            <n-grid :cols="24" :x-gap="12">
                <!-- <n-form-item-gi :span="24" :label="$t('活动场馆')" :required="true" path="ip">
                    <n-checkbox-group v-model:value="formData.ip" name="ip" path="ip" @change="updateParentData">
                        <n-space>
                            <n-checkbox :value="0">{{ $t('全选') }}</n-checkbox>
                            <n-checkbox :value="1">{{ $t('kk体育') }}</n-checkbox>
                            <n-checkbox :value="2">{{ $t('kk真人') }}</n-checkbox>
                            <n-checkbox :value="3">{{ $t('kk电游') }}</n-checkbox>
                        </n-space>
                    </n-checkbox-group>
                </n-form-item-gi> -->
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('VIP等级要求')" :required="true" path="ip">
                    <n-select :options="1" v-model:value="formData.vipLevelId" :placeholder="$t(' 站点名称')" @change="updateParentData" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('赠送形式')" :required="true" path="ip">
                    <n-radio-group v-model:value="formData.incentiveMethods" name="ip" path="ip" @change="updateParentData">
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
