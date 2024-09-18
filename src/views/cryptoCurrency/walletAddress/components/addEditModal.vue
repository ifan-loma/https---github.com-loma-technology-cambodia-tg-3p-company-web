<script lang="tsx" setup>
    import { updateVirtualCoinWallet } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: 0,
        virtualCoinId: undefined, //虚拟币id virtual Coin Id
        walletAddress: '', //钱包地址 wallet address
        protocols: '', //协议 protocol
        isEnabled: 1, //状态(1-启用 0--禁用) is enabled 1:enabled 2:disabled
        sort: 1, //排序值
        remarks: '', //备注
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增钱包'), t('编辑钱包')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams(PARAMS, props);

    const rules: FormRules = {
        virtualCoinId: [
            {
                required: true,
                trigger: ['blur', 'change'],
                message: t('币种不能为空'),
            },
        ],
        walletAddress: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('钱包地址不能为空'),
            },
        ],
        protocols: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('协议不能为空'),
            },
        ],
        sort: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('排序值不能为空'),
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

    const virtualCoinList = ref<any[]>([]);
    const handleInit = () => {
        props.curItemdetail.id ? generateParams() : initParams();
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('币种')" path="virtualCoinId">
                <n-select v-model:value="params.virtualCoinId" :options="virtualCoinList" />
            </n-form-item>
            <n-form-item :label="$t('地址')" path="walletAddress">
                <CustomInput v-model:value="params.walletAddress" :placeholder="$t('地址')" />
            </n-form-item>
            <n-form-item :label="$t('协议')" path="protocols">
                <CustomInput v-model:value="params.protocols" :placeholder="$t('协议')" />
            </n-form-item>
            <n-form-item :label="$t('status')" path="isEnabled" required>
                <n-radio-group v-model:value="params.isEnabled">
                    <n-space>
                        <n-radio :value="1" :label="$t('启用')"></n-radio>
                        <n-radio :value="0" :label="$t('禁用')"></n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('排序')" path="sort">
                <n-input-number v-model:value="params.sort" :min="1" :placeholder="$t('排序')" />
            </n-form-item>
            <n-form-item :label="$t('remarks_')">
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
    </CustomModal>
</template>
