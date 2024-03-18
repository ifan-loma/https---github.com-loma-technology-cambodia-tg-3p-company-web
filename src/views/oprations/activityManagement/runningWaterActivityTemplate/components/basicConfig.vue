<script lang="ts" setup>
    import type { FormRules, NDatePicker } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';

    const { loading, setLoading } = useLoading();

    const PARAMS = {
        id: null,
        ip: '',
        remark: '',
    };
    const { t } = useI18n();

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<Request_API.saveIPParams>(PARAMS);

    const rules: FormRules = {
        ip: [
            { required: true, message: t('请输入IP'), trigger: ['blur', 'input'] },
            { pattern: /^(\d{1,3}\.){3}\d{1,3}$/, message: t('IP格式不正确'), trigger: 'blur' },
        ],
    };

    const postData = async () => {
        setLoading(true);
        try {
            // isEdit.value ? await putupdateIP({ params: params.value }) : await postSaveIp({ params: params.value });
            // window.$notification?.success({ title: isEdit.value ? t('编辑白名单') : t('新增白名单'), duration: 1000 });
        } finally {
            setLoading(false);
        }
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-550">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('活动名称')" :required="true" path="ip">
                    <CustomInput v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('活动主标题-中文')" :required="true" path="ip">
                    <CustomInput v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('详情页路由地址')" :required="true" path="ip">
                    <CustomInput v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('活动对象')" :required="true" path="ip">
                    <n-select :options="[]" v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="24" :label="$t('展示设备')" :required="true" path="ip">
                    <n-checkbox-group v-model:value="params.ip" name="ip" path="ip">
                        <n-space>
                            <n-checkbox :value="0">{{ $t('全选') }}</n-checkbox>
                            <n-checkbox :value="1">{{ $t('PC') }}</n-checkbox>
                            <n-checkbox :value="2">{{ $t('IOS') }}</n-checkbox>
                            <n-checkbox :value="3">{{ $t('H5') }}</n-checkbox>
                        </n-space>
                    </n-checkbox-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('活动周期')" :required="true" path="ip">
                    <n-radio-group v-model:value="params.ip" name="ip" path="ip">
                        <n-space>
                            <n-radio :value="0">{{ $t('指定时间') }}</n-radio>
                            <n-radio :value="1">{{ $t('永久') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('展示时间')" :required="true" path="ip">
                    <n-date-picker :placeholder="$t(' 站点名称')" type="date" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('活动时间')" :required="true" path="ip">
                    <n-date-picker :placeholder="$t(' 站点名称')" type="date" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
