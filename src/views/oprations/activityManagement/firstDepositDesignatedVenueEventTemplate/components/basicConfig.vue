<script lang="ts" setup>
    import type { FormRules, NDatePicker } from 'naive-ui';
    import { useCustomForm } from '@/hooks';
    interface Props {
        data: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const formData = ref(props.data);

    const { formRef } = useCustomForm();

    const rules: FormRules = {
        activityName: [{ required: true, message: t('请输入活动名称'), trigger: ['blur', 'input'] }],
    };

    const activityObjects = [
        { value: 0, label: t('全部会员') },
        { value: 1, label: t('名单内会员') },
    ];
    const updateParentData = () => {
        emit('update:data', formData.value, 'basic');
    };

    // const handleupdateRange = (v: string[]) => {
    //     if (rangeOptions) {
    //         if (rangeOptions[0]) {
    //             params.value[rangeOptions[0]] = v[0] + ' 00:00:00';
    //         }
    //         if (rangeOptions[1]) {
    //             params.value[rangeOptions[1]] = v[1] + ' 23:59:59';
    //         }
    //     }
    // };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-550">
        <CustomForm ref="formRef" :model="formData" :rules="rules">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('活动名称')" :required="true" path="activityName">
                    <n-input v-model:value="formData.activityName" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('活动主标题')" :required="true" path="ip">
                    <n-input v-model:value="formData.mainTitleCn" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('详情页路由地址')" :required="true" path="ip">
                    <n-input v-model:value="formData.detailUrl" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('活动对象')" :required="true" path="ip">
                    <n-select :options="activityObjects" v-model:value="formData.targetType" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('活动周期')" :required="true" path="ip">
                    <n-radio-group v-model:value="formData.periodType" name="ip" path="ip">
                        <n-space>
                            <n-radio :value="0">{{ $t('指定时间') }}</n-radio>
                            <n-radio :value="1">{{ $t('永久') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <template v-if="formData.periodType">
                    <n-form-item-gi :span="12" :label="$t('展示时间')" :required="true" path="ip">
                        <n-date-picker :placeholder="$t(' 站点名称')" type="datetime" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="12" :label="$t('活动时间')" :required="true" path="ip">
                        <n-date-picker :placeholder="$t(' 站点名称')" type="datetime" />
                    </n-form-item-gi>
                </template>
                <template v-else>
                    <n-form-item-gi :span="12" :label="$t('展示时间')" :required="true" path="ip">
                        <n-date-picker :placeholder="$t(' 站点名称')" type="daterange" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="12" :label="$t('活动时间')" :required="true" path="ip">
                        <n-date-picker :placeholder="$t(' 站点名称')" type="daterange" />
                    </n-form-item-gi>
                </template>
            </n-grid>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
