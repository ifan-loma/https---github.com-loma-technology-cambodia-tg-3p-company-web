<!--
 * @Author: your name
 * @Date: 2024-03-16 17:23:42
 * @LastEditors: your name
 * @LastEditTime: 2024-06-06 17:22:59
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\fundsManagement\OnlinePaymentConfiguration\OnlineDepositTypeManagement\components\addEditModal.vue
-->
<script lang="tsx" setup>
    import { saveOrUpdateDepositType } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.depositEditParams>;
        currencySelectList: Partial<Request_API.allCurrenciesRes>[];
        depositTabSelectList: Partial<Request_API.DepositTab>[];
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams = {
        id: undefined,
        depositType: '',
        displayName: '',
        superscript: '',
        sort: undefined,
        depositTabConfigId: undefined,
        currencyId: undefined,
        currency: '',
        isEnabled: 1,
        merchantId: undefined,
        currentSysUserId: undefined,
        currentSysUserName: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_new_deposit_type'), t('edit_deposit_type')],
    });

    const { formRef, submit, validate } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.depositEditParams>(initialParams, props);

    const rules: FormRules = {
        depositType: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('deposit_type_cannot'),
            },
        ],
        depositTabConfigId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('deposit_tab_cannot'),
            },
        ],
        currencyId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('payment_currency_cannot'),
            },
        ],
        displayName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('display_name_cannot'),
            },
        ],
        sort: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('sorting_cannot'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await saveOrUpdateDepositType({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('edit_deposit_type') : t('add_new_deposit_type'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInitParams = () => {
        initParams();
    };

    const handleInit = () => {
        props.curItemdetail.id ? generateParams() : handleInitParams();
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('deposit_type')">
                <span>{{ params.depositType ?? '-' }}</span>
            </n-form-item>
            <n-form-item :label="$t('currency_type')">
                <span>{{ params.currency ?? '-' }}</span>
            </n-form-item>
            <n-form-item :label="$t('deposit_tab')" path="depositTabConfigId">
                <n-select v-model:value="params.depositTabConfigId" :options="depositTabSelectList" label-field="pageSignature" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('display_name')" path="displayName">
                <CustomInput v-model:value="params.displayName" :placeholder="$t('please_enter_display')" />
            </n-form-item>
            <n-form-item :label="$t('sort')" path="sort">
                <n-input-number class="w-100%" v-model:value="params.sort" :showButton="false" :precision="0" :placeholder="$t('please_sorting')" />
            </n-form-item>
            <n-form-item :label="$t('status')" :required="true" path="isEnabled">
                <n-radio-group v-model:value="params.isEnabled" name="isEnabled">
                    <n-space>
                        <n-radio :value="true">{{ $t('open') }}</n-radio>
                        <n-radio :value="false">{{ $t('close') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('icon')" path="superscript">
                <Customupload v-model:src="params.superscript" @finish="validate" :type="1" />
                <div class="text-12 color-#d03030">
                    {{ $t('please_upload_an_image_not_exceeding_500kb,') }}
                    {{ $t('image_size') }}
                </div>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
