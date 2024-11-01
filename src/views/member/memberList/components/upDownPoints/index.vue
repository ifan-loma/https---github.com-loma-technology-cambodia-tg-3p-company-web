<script lang="tsx" setup>
    import { createManualMembershipIncrease } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    const { t } = useI18n();
    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const emit = defineEmits<Emits>();

    const props = withDefaults(defineProps<Props>(), {
        show: false,
        curItemdetail: {} as any,
    });

    const PARAMS = {
        memberId: '', //会员ID
        type: 0, //0:上分，1：下分
        chargeAmount: undefined, //上下分金额
        remitterName: '', //汇款人
        voucher: '', //凭证
        remark: '', //备注
        codingRatio: 1,
    };

    const rules = computed<FormRules>(() => {
        return {
            chargeAmount: [
                {
                    type: 'number',
                    required: true,
                    message: t('amount_cannot_empty'),
                    trigger: ['blur', 'input'],
                },
            ],
            codingRatio: [
                {
                    type: 'number',
                    required: true,
                    message: t('turnover_multiplier_empty'),
                    trigger: ['blur', 'input'],
                },
            ],
        };
    });

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('Up_and_down')],
    });

    const { formRef, submit, validate } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS);

    const createhandle = async () => {
        setModalLoading(true);
        try {
            const res = await createManualMembershipIncrease({
                params: {
                    memberId: props.curItemdetail.memberId,
                    type: params.value.type,
                    chargeAmount: params.value.chargeAmount,
                    remitterName: params.value.remitterName, //汇款人
                    voucher: params.value.voucher, //凭证
                    remark: params.value.remark, //备注
                    codingRatio: params.value.codingRatio,
                },
            });
            window.$notification?.success({ title: res.message, duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const radioChange = (val: any) => {
        if (val.toString() === '1') {
            params.value.codingRatio = undefined;
        } else {
            params.value.codingRatio = 1;
        }
    };

    watch(
        () => props.show,
        o => {
            if (o) initParams();
        },
    );
</script>

<template>
    <n-drawer v-model:show="showModal" width="550" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="createhandle">
                <n-form-item :label="$t('member_account')">
                    <span>{{ curItemdetail.memberAccount }}</span>
                </n-form-item>
                <n-form-item :label="$t('type')" path="type" required>
                    <n-radio-group v-model:value="params.type" @update:value="radioChange">
                        <n-space>
                            <n-radio :value="0">{{ $t('recharge') }}</n-radio>
                            <n-radio :value="1">{{ $t('Withdrawal') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item>
                <n-form-item :label="$t('amount')" path="chargeAmount">
                    <n-input-number v-model:value="params.chargeAmount" :show-button="false" :min="0" />
                </n-form-item>
                <n-form-item :label="$t('turnover_multiplier_')" path="codingRatio" v-if="params.type.toString() === '0'">
                    <n-input-number v-model:value="params.codingRatio" :show-button="false" :min="0" />
                </n-form-item>
                <n-form-item :label="$t('Remittant')">
                    <n-input v-model:value="params.remitterName" />
                </n-form-item>
                <n-form-item :label="$t('Remittance_voucher')">
                    <Customupload ref="CustomuploadRef" v-model:src="params.voucher" @finish="validate" :closevaliRatio="true" />
                </n-form-item>
                <n-form-item :label="$t('remark')" path="remark">
                    <CustomInput
                        type="textarea"
                        v-model:value="params.remark"
                        :maxlength="100"
                        :placeholder="$t('within_100')"
                        :autosize="{
                            minRows: 4,
                            maxRows: 6,
                        }"
                        show-count />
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
