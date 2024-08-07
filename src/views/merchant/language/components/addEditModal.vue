<script lang="ts" setup>
    import { postaddSysLanguage, postupdateSysLanguage } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { useLangStore } from '@/store';
    import type { FormRules } from 'naive-ui';

    interface Props {
        curItemdetail: Partial<Request_API.sysLanguageListRes>;
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: null,
        languageName: null,
        languageCode: '',
        languageIcon: '',
        isEnabled: false,
    };

    const { t } = useI18n();

    const langStore = useLangStore();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增语言'), t('编辑条目')],
    });
    const { formRef, submit, validate } = useCustomForm();
    const { params, handleInit } = useParams<Request_API.saveSysLanguageParams>(PARAMS, props);

    const rules: FormRules = {
        languageName: [{ required: true, message: t('请选择语言名称'), trigger: ['blur', 'change'] }],
        languageIcon: [{ required: true, message: t('请上传语言图标') }],
        isEnabled: [{ type: 'boolean', required: true, message: t('请选择状态'), trigger: ['change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            isEdit.value ? await postupdateSysLanguage({ params: params.value }) : await postaddSysLanguage({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            langStore.getLanguageList();
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('语言名称')" path="languageName">
                <CustomInput v-model:value="params.languageName" />
            </n-form-item>
            <n-form-item :label="$t('语言编码')">
                <CustomInput v-model:value="params.languageCode" />
            </n-form-item>
            <n-form-item :label="$t('状态')" path="isEnabled">
                <n-radio-group v-model:value="params.isEnabled" name="radiogroup">
                    <n-space>
                        <n-radio :value="true">{{ $t('开启') }}</n-radio>
                        <n-radio :value="false">{{ $t('禁用') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('语言图标')" path="languageIcon">
                <Customupload v-model:src="params.languageIcon" @finish="validate" />
                <div class="text-12 color-#d03030">
                    {{ $t('请上传大小不超过1MB格式为png/jpg/jpeg的图片') }}
                </div>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
