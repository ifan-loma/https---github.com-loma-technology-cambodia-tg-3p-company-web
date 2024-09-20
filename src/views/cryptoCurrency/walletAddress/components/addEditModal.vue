<script lang="tsx" setup>
    import { updateVirtualCoinWallet } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
        virtualCoinList: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: undefined,
        virtualCoinId: undefined, //虚拟币id virtual Coin Id
        walletAddress: '', //钱包地址 wallet address
        protocols: '', //协议 protocol
        isEnabled: 1, //状态(1-启用 0--禁用) is enabled 1:enabled 2:disabled
        sort: 1, //排序值
        remarks: '', //备注
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('New_wallet'), t('Edit_wallet')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams(PARAMS, props);

    const rules: FormRules = {
        virtualCoinId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'change'],
                message: t('currency_cannot'),
            },
        ],
        walletAddress: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('wallet_address_cannot_empty'),
            },
        ],
        protocols: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('protocol_cannot_empty'),
            },
        ],
        sort: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('sort_value_cannot_empty'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await updateVirtualCoinWallet({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        props.curItemdetail.id ? generateParams() : initParams();
    };

    watch(
        () => props.show,
        o => {
            if (o) handleInit();
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="550">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-form-item :label="$t('currency')" path="virtualCoinId" label-width="80">
                    <n-select v-model:value="params.virtualCoinId" :options="virtualCoinList" value-field="id" label-field="coinName" />
                </n-form-item>
                <n-form-item :label="$t('Wallet_address')" path="walletAddress" label-width="80">
                    <CustomInput v-model:value="params.walletAddress" :placeholder="$t('Wallet_address')" />
                </n-form-item>
                <n-form-item :label="$t('protocol')" path="protocols" label-width="80">
                    <CustomInput v-model:value="params.protocols" :placeholder="$t('protocol')" />
                </n-form-item>
                <n-form-item :label="$t('status')" path="isEnabled" required label-width="80">
                    <n-radio-group v-model:value="params.isEnabled">
                        <n-space>
                            <n-radio :value="1" :label="$t('enable')"></n-radio>
                            <n-radio :value="0" :label="$t('disable')"></n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item>
                <n-form-item :label="$t('sort')" path="sort" label-width="80">
                    <n-input-number v-model:value="params.sort" :min="1" :placeholder="$t('sort')" />
                </n-form-item>
                <n-form-item :label="$t('remarks_')" label-width="80">
                    <CustomInput
                        type="textarea"
                        v-model:value="params.remarks"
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
