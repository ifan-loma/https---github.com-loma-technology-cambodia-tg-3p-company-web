<script lang="tsx" setup>
    import { useCustomForm, useLoading, useParams } from '@/hooks';
    import type { DialogReactive, FormItemRule, FormRules } from 'naive-ui';

    const { t, locale } = useI18n();

    const { loading, setLoading } = useLoading();

    const { formRef, submit, validate, restoreValidation } = useCustomForm();

    const PARAMS: Request_API.Fund = {
        id: null,
        account: '',
        name: '',
        vipLevel: '',
        balance: null,
        adjustmentType: null,
        adjustedAmount: null,
        codingMultiplier: null,
        reason: '',
        attachment: '',
        activityId: '',
        demandFlow: null,
    };
    const ADJUSTMENT_TYPE = [
        {
            value: 0,
            label: t('member_activities'),
        },
        {
            value: 1,
            label: t('member_rebate'),
        },
        {
            value: 2,
            label: t('member_deposit'),
        },
        {
            value: 3,
            label: t('member_vip_benefits'),
        },
        {
            value: 4,
            label: t('other_adjustments'),
        },
    ];
    const { params, initParams } = useParams<Request_API.Fund>(PARAMS);

    const validateRequired = (rule: FormItemRule, value: string | number): boolean => {
        if (params.value.adjustmentType === 0) {
            return !!value;
        } else {
            return true;
        }
    };
    const rules: FormRules = {
        account: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('member_account_cannot'),
            },
        ],
        adjustmentType: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'change'],
                message: t('adjustment_type_cannot'),
            },
        ],
        adjustedAmount: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('adjustment_amount_cannot'),
            },
        ],
        codingMultiplier: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('betting_multiplier_cannot'),
            },
        ],
        reason: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('application_reason'),
            },
        ],
        activityId: [
            {
                // required: true,
                trigger: ['blur', 'input'],
                message: t('activity_id_cannot'),
                validator: validateRequired,
            },
        ],
        demandFlow: [
            {
                // required: true,
                trigger: ['blur', 'input'],
                message: t('required_flow_cannot'),
                validator: validateRequired,
            },
        ],
    };

    const showModal = ref<boolean>(false);

    const postData = async () => {
        const dialog = window.$dialog?.info({
            title: t('tip'),
            content: t('are_you_sure_you_want_to_perform') + '?',
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    setLoading(true);
                } finally {
                    dialog.loading = false;
                    setLoading(false);
                    showModal.value = true;
                }
            },
        }) as DialogReactive;
    };

    const handleInitParams = () => {
        initParams();
        restoreValidation();
    };
    const closeModal = () => {
        showModal.value = false;
    };
</script>

<template>
    <CommonPage>
        <n-spin :show="loading">
            <div class="flex justify-center">
                <n-card class="w-600 shadow-xl rounded-10">
                    <template #header>
                        <n-text class="font-bold">{{ $t('member_manual_amount') }}</n-text>
                    </template>
                    <div class="flex-col items-center">
                        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                            <n-form-item :label="$t('member_account_')" path="account">
                                <n-input v-model:value="params.account" :placeholder="$t('please_enter')" />
                            </n-form-item>
                            <n-form-item :label="$t('member_name')" path="name">
                                <n-input v-model:value="params.name" :placeholder="$t('please_enter')" />
                            </n-form-item>
                            <n-form-item :label="$t('member_vip')" path="vipLevel">
                                <n-input v-model:value="params.vipLevel" :placeholder="$t('please_enter')" />
                            </n-form-item>
                            <n-form-item :label="$t('account_balance')" path="balance">
                                <n-input-number class="w-100%" v-model:value="params.balance" :min="0" :showButton="false" :precision="2" />
                                <span class="mx-8" :class="{ 'w-60': locale !== 'zh-CN' }">{{ $t('yuan') }}</span>
                                <n-button type="info" @click="validate">
                                    <template #icon>
                                        <TheIcon icon="ant-design:search-outlined" :size="16" />
                                    </template>
                                    {{ $t('query') }}
                                </n-button>
                            </n-form-item>
                            <n-form-item :label="$t('adjustment_type')" path="adjustmentType">
                                <n-select v-model:value="params.adjustmentType" :options="ADJUSTMENT_TYPE" :placeholder="$t('please_select')" />
                            </n-form-item>
                            <n-form-item :label="$t('activity_id')" path="activityId" v-show="params.adjustmentType === 0" :required="true">
                                <n-input v-model:value="params.activityId" :placeholder="$t('please_enter')" />
                            </n-form-item>
                            <n-form-item :label="$t('required_flow')" path="demandFlow" v-show="params.adjustmentType === 0" :required="true">
                                <n-input-number class="w-100%" v-model:value="params.demandFlow" :min="0" :showButton="false" :precision="0" />
                            </n-form-item>
                            <n-form-item :label="$t('adjustment_amount')" path="adjustedAmount">
                                <n-input-number class="w-100%" v-model:value="params.adjustedAmount" :min="0" :showButton="false" :precision="2" />
                                <span class="ml-10">{{ $t('yuan') }}</span>
                            </n-form-item>
                            <n-form-item :label="$t('betting_multiplier')" path="codingMultiplier">
                                <n-input-number class="w-100%" v-model:value="params.codingMultiplier" :min="0" :showButton="false" :precision="2" />
                            </n-form-item>
                            <n-form-item :label="$t('reason_for')" path="reason">
                                <n-input
                                    type="textarea"
                                    v-model:value="params.reason"
                                    :maxlength="50"
                                    :placeholder="$t('within_50')"
                                    :autosize="{
                                        minRows: 4,
                                        maxRows: 6,
                                    }"
                                    show-count />
                            </n-form-item>
                            <n-form-item :label="$t('upload_attachment')" path="attachment">
                                <Customupload v-model:src="params.attachment" :showPreview="true" @finish="validate" />
                            </n-form-item>
                        </CustomForm>
                        <div class="text-center">
                            <n-space justify="center">
                                <n-button type="success" @click="submit" :loading="loading">
                                    <template #icon>
                                        <TheIcon icon="ant-design:check-circle-outlined" />
                                    </template>
                                    {{ $t('save') }}
                                </n-button>
                                <n-button @click="handleInitParams" type="warning">
                                    <template #icon>
                                        <TheIcon icon="ion:ios-close-circle-outline" />
                                    </template>
                                    {{ $t('reset') }}
                                </n-button>
                            </n-space>
                        </div>
                    </div>
                </n-card>
            </div>
        </n-spin>
        <n-modal v-model:show="showModal" :mask-closable="false">
            <n-card style="width: 600px" :bordered="false" size="huge" role="dialog" aria-modal="true">
                <div class="flex flex-col text-center">
                    <n-text class="p-10 mt-10" :size="36">{{ t('amount_addition') }}</n-text>
                    <n-text class="p-10 mt-10">{{ t('order_number') }}:{{ 'r20210406102064397' }}{{ t('waiting_for') }}</n-text>
                </div>
                <template #footer>
                    <n-space justify="center">
                        <n-button type="success" @click="closeModal" :loading="loading">
                            <template #icon>
                                <TheIcon icon="ant-design:check-circle-outlined" />
                            </template>
                            {{ $t('return') }}
                        </n-button>
                    </n-space>
                </template>
            </n-card>
        </n-modal>
    </CommonPage>
</template>
