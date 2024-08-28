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
        title: [t('新增'), t('编辑')],
    });
    const { formRef, validate, submit } = useCustomForm();
    const { params, initParams, generateParams } = useParams<Request_API.customerServiceParams>(PARAMS, props);

    const status = [
        { value: true, label: t('启用') },
        { value: false, label: t('禁用') },
    ];

    const rules: FormRules = {
        serviceName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请输入名称'),
            },
        ],

        serviceAccount: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请输入账号'),
            },
        ],
        serviceLink: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请输入链接'),
            },
        ],
        logo: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传Logo'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await postSaveUpdateCustomerService({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('审核') : t('新增黑名单'), duration: 1000 });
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
            <n-form-item :label="$t('名称')" path="serviceName">
                <n-input v-model:value="params.serviceName" :placeholder="$t('请输入')" :maxlength="20" />
            </n-form-item>
            <n-form-item :label="$t('账号')" path="serviceAccount">
                <n-input v-model:value="params.serviceAccount" :placeholder="$t('请输入')" :maxlength="20" />
            </n-form-item>
            <n-form-item :label="$t('链接')" path="serviceLink">
                <n-input v-model:value="params.serviceLink" :placeholder="$t('请输入')" :maxlength="20" />
            </n-form-item>
            <n-form-item :label="$t('状态')">
                <n-radio-group v-model:value="params.isEnabled" name="isEnabled">
                    <n-space>
                        <n-radio :value="item.value" v-for="item in status" :key="item.value">{{ item.label }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('Logo')" path="logo" :required="true">
                <Customupload v-model:src="params.logo" @finish="validate" />
            </n-form-item>
            <n-space vertical align="center" mb-10>
                <div class="text-12 color-#d03030">
                    {{ $t('请上传大小不超过2MB格式为png/jpg/jpeg的图片') }}
                    {{ $t('图片大小比例为1:1') }}
                </div>
            </n-space>
        </CustomForm>
    </CustomModal>
</template>
