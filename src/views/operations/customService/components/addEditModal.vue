<script lang="ts" setup>
    import { type FormRules, NFormItem, NInput } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { postSaveUpdateCustomerService } from '@/api';

    interface Props {
        curItemdetail: Partial<Request_API.customerServiceRes>;
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const emit = defineEmits<Emits>();
    const props = withDefaults(defineProps<Props>(), {
        curItemdetail: () => ({}),
        show: false,
    });

    const PARAMS = {
        serviceName: '',
        serviceAccount: '',
        serviceLink: '',
        isEnabled: true,
        logo: '',
        id: null,
    };

    const { t } = useI18n();
    const { title, showModal, modalLoading, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_new'), t('edit')],
    });
    const { formRef, validate, submit } = useCustomForm();
    const { params, initParams, generateParams } = useParams<Request_API.customerServiceParams>(PARAMS, props);

    const status = [
        { value: true, label: t('enable') },
        { value: false, label: t('disable') },
    ];

    const rules: FormRules = {
        serviceName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('please_enter_a'),
            },
        ],

        serviceAccount: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('please_enter_account'),
            },
        ],
        serviceLink: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('please_enter_a_link'),
            },
        ],
        logo: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('please_upload'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await postSaveUpdateCustomerService({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('review') : t('add_to'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
        params.value.status = Number(props.curItemdetail.status);
    };

    const handleInit = () => {
        props.curItemdetail.id ? handleParams() : initParams();
    };
</script>

<template>
    <CustomModal class="w-500" v-model:show="showModal" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('name')" path="serviceName">
                <n-input v-model:value="params.serviceName" :placeholder="$t('please_enter')" :maxlength="20" />
            </n-form-item>
            <n-form-item :label="$t('account')" path="serviceAccount">
                <n-input v-model:value="params.serviceAccount" :placeholder="$t('please_enter')" :maxlength="20" />
            </n-form-item>
            <n-form-item :label="$t('link')" path="serviceLink">
                <n-input v-model:value="params.serviceLink" :placeholder="$t('please_enter')" :maxlength="20" />
            </n-form-item>
            <n-form-item :label="$t('status')">
                <n-radio-group v-model:value="params.isEnabled" name="isEnabled">
                    <n-space>
                        <n-radio :value="item.value" v-for="item in status" :key="item.value">{{ item.label }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('logo')" path="logo" :required="true">
                <Customupload v-model:src="params.logo" @finish="validate" />
            </n-form-item>
            <n-space vertical align="center" mb-10>
                <div class="text-12 color-#d03030">
                    {{ $t('please_upload_an_image_not') }}
                    {{ $t('image_size') }}
                </div>
            </n-space>
        </CustomForm>
    </CustomModal>
</template>
