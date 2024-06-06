<!--
 * @Author: your name
 * @Date: 2024-03-16 17:23:42
 * @LastEditors: your name
 * @LastEditTime: 2024-06-06 14:37:01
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
        title: [t('新增存款类型'), t('编辑存款类型')],
    });

    const { formRef, submit, validate } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.depositEditParams>(initialParams, props);

    const rules: FormRules = {
        depositType: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('存款类型不能为空'),
            },
        ],
        depositTabConfigId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('存款页签不能为空'),
            },
        ],
        currencyId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('支付币种不能为空'),
            },
        ],
        displayName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('显示名称不能为空'),
            },
        ],
        sort: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('排序不能为空'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await saveOrUpdateDepositType({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('编辑存款类型') : t('新增存款类型'), duration: 1000 });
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
            <n-form-item :label="$t('存款类型')" path="depositType">
                <CustomInput v-model:value="params.depositType" :placeholder="$t('请输入存款类型')" />
            </n-form-item>
            <n-form-item :label="$t('存款页签')" path="depositTabConfigId">
                <n-select v-model:value="params.depositTabConfigId" :options="depositTabSelectList" label-field="pageSignature" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('货币类型')" path="currencyId">
                <n-select v-model:value="params.currencyId" :options="currencySelectList" label-field="currencyName" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('显示名称')" path="displayName">
                <CustomInput v-model:value="params.displayName" :placeholder="$t('请输入显示名称')" />
            </n-form-item>
            <n-form-item :label="$t('排序')" path="sort">
                <n-input-number class="w-100%" v-model:value="params.sort" :showButton="false" :precision="0" :placeholder="$t('请输入排序')" />
            </n-form-item>
            <n-form-item :label="$t('状态')" :required="true" path="isEnabled">
                <n-radio-group v-model:value="params.isEnabled" name="isEnabled">
                    <n-space>
                        <n-radio :value="true">{{ $t('开启') }}</n-radio>
                        <n-radio :value="false">{{ $t('关闭') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('图标')" path="superscript">
                <Customupload v-model:src="params.superscript" @finish="validate" :type="1" />
                <div class="text-12 color-#d03030">
                    {{ $t('请上传大小不超过500KB, w150*h150, 格式为webp/jpg/jpeg的图片') }}
                </div>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
