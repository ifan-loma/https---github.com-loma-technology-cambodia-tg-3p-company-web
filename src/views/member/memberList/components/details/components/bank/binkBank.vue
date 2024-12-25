<script lang="tsx" setup>
    import { bindBank } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormItemRule, FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
        validBankChannelSettings: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        memberId: null,
        bankId: undefined,
        address: '',
        realName: '',
        bankAccount: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('New_bank_card')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, initParams } = useParams(PARAMS, props);

    const rules: FormRules = {
        bankId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('bank_name_cannot'),
            },
        ],
        address: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('Can_t_be_empty_to_open_an_account'),
            },
        ],
        realName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('cardholder_name_cannot'),
            },
            {
                required: true,
                trigger: ['blur', 'input'],
                validator: async (rule: FormItemRule, value: string) => {
                    if (!value) return;
                    return new Promise<void>((resolve, reject) => {
                        if (value.length > 30) {
                            reject(new Error(t('The_cardholder_name_cannot_exceed_30_characters')));
                        } else {
                            resolve();
                        }
                    });
                },
            },
            {
                required: true,
                trigger: ['blur', 'input'],
                validator: async (rule: FormItemRule, value: string) => {
                    if (!value) return;
                    const isNumber = /[0-9]$/;
                    return new Promise<void>((resolve, reject) => {
                        if (isNumber.test(value)) {
                            reject(new Error(t('The_cardholder_s_name_cannot_contain_numbers')));
                        } else {
                            resolve();
                        }
                    });
                },
            },
        ],
        bankAccount: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('bank_card_number_cannot'),
            },
            {
                required: true,
                trigger: ['blur', 'input'],
                validator: async (rule: FormItemRule, value: string) => {
                    if (!value) return;
                    const isBankcardCheck = /^[0-9]{6,50}$/;
                    return new Promise<void>((resolve, reject) => {
                        if (!isBankcardCheck.test(value)) {
                            reject(new Error(t('Bank_card_number_format_error')));
                        } else {
                            resolve();
                        }
                    });
                },
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await bindBank({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        initParams();
        params.value.memberId = props.curItemdetail.memberId;
        params.value.realName = props.curItemdetail.memberName;
    };

    watch(
        () => props.show,
        o => {
            if (o) handleInit();
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="550" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-form-item label-placement="top" label-align="left" :label="$t('bank_name')" path="bankId">
                    <n-select
                        v-model:value="params.bankId"
                        :options="validBankChannelSettings"
                        :placeholder="$t('bank_name')"
                        label-field="bankName"
                        value-field="id" />
                </n-form-item>
                <n-form-item label-placement="top" label-align="left" :label="$t('Account_opening')" :required="true" path="address">
                    <CustomInput v-model:value="params.address" :placeholder="$t('Account_opening')" />
                </n-form-item>
                <n-form-item label-placement="top" label-align="left" :label="$t('cardholder_name')" :required="true" path="realName">
                    <CustomInput
                        v-model:value="params.realName"
                        :placeholder="$t('please_enter')"
                        :disabled="props.curItemdetail.realNameStatus.toString() === '0' ? false : true" />
                </n-form-item>
                <n-form-item label-placement="top" label-align="left" :label="$t('bank_card_number')" :required="true" path="bankAccount">
                    <CustomInput v-model:value="params.bankAccount" :placeholder="$t('please_enter')" />
                </n-form-item>
            </CustomForm>
            <template #footer>
                <div class="w-100% f-c-c">
                    <n-button type="primary" @click="submit" :loading="modalLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
</template>
