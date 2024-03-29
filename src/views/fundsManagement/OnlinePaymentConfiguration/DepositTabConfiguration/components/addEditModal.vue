<script lang="tsx" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { updateDepositTab } from '@/api';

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
        // sort: undefined,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增存款页签'), t('编辑存款页签')],
    });

    const { formRef, submit, validate } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.DepositTab>(initialParams, props);

    const rules: FormRules = {
        pageSignature: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('页签名称不能为空'),
            },
        ],
        pictures: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传角标图片'),
            },
        ],
        // sort: [
        //     {
        //         type: 'number',
        //         required: true,
        //         trigger: ['blur', 'input'],
        //         message: t('排序不能为空'),
        //     },
        // ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            isEdit.value ? await updateDepositTab({ params: params.value }) : await updateDepositTab({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('编辑存款页签') : t('新增存款页签'), duration: 1000 });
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
            <n-form-item :label="$t('排序')" path="sort">
                <n-input-number class="w-100%" v-model:value="params.sort" :min="1" :showButton="false" :precision="0" />
            </n-form-item>
            <n-form-item :label="$t('页签名称')" :required="true" path="pageSignature">
                <CustomInput v-model:value="params.pageSignature" :placeholder="$t('5~10位字母和数字组合')" />
            </n-form-item>
            <n-form-item :label="$t('角标图片')" path="pictures">
                <Customupload v-model:src="params.pictures" @finish="validate" />
            </n-form-item>
        </CustomForm>
        <n-space vertical align="center">
            <div class="text-12 color-#d03030">
                {{ $t('支持格式：jpeg/jpg/webp, 且不能超过500kb, 图片建议尺寸：w150xh150') }}
            </div>
        </n-space>
    </CustomModal>
</template>
