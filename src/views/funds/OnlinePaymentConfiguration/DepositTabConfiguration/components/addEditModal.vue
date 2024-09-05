<!--
 * @Author: your name
 * @Date: 2024-03-16 17:23:42
 * @LastEditors: your name
 * @LastEditTime: 2024-06-06 17:43:35
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\fundsManagement\OnlinePaymentConfiguration\DepositTabConfiguration\components\addEditModal.vue
-->
<script lang="tsx" setup>
    import { updateDepositTab } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.DepositTab>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.DepositTab = {
        id: null,
        pageSignature: '',
        pictures: '',
        status: 0,
        sort: undefined,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_new_deposit'), t('edit_deposit')],
    });

    const { formRef, submit, validate } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.DepositTab>(initialParams, props);

    const rules: FormRules = {
        pageSignature: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('tab_name_cannot'),
            },
        ],
        pictures: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('please_upload_a'),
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
            isEdit.value ? await updateDepositTab({ params: params.value }) : await updateDepositTab({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('changes_saved') : t('add_new_deposit'), duration: 1000 });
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
            <n-form-item :label="$t('sort')" path="sort">
                <n-input-number class="w-100%" v-model:value="params.sort" :min="1" :showButton="false" :precision="0" />
            </n-form-item>
            <n-form-item :label="$t('tab_name')" :required="true" path="pageSignature">
                <CustomInput v-model:value="params.pageSignature" :placeholder="$t('5~10_character')" />
            </n-form-item>
            <n-form-item :label="$t('badge_image')" path="pictures">
                <Customupload v-model:src="params.pictures" @finish="validate" :type="1" />
            </n-form-item>
        </CustomForm>
        <n-space vertical align="center">
            <div class="text-12 color-#d03030">
                {{ $t('supported_formats:') }}
            </div>
        </n-space>
    </CustomModal>
</template>
