<script lang="ts" setup>
    import { type FormRules, FormItemRule } from 'naive-ui';
    import { useCustomModal, useCustomForm } from '@/hooks';
    import { postaddSysMultipleLanguage } from '@/api';
    import { useLangStore } from '@/store';

    interface Props {
        show: boolean;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();
    const langStore = useLangStore();

    const PARAMS = ref<Partial<Request_API.addSysMultipleLanguageParams[]>>([]);

    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();

    const rules = computed<FormRules>(() => {
        return {
            ZH: [
                {
                    validator: (rule: FormItemRule, value: string) => {
                        const zhItem = PARAMS.value.find(item => item?.languageCode === 'ZH');
                        if (zhItem && zhItem.description === '') {
                            return new Error(t('请输入'));
                        } else return true;
                    },
                    trigger: ['blur', 'change'],
                },
            ],
        };
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            await postaddSysMultipleLanguage({ params: PARAMS.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };
    const generateParamsArray = () => {
        PARAMS.value = langStore.getlanguageLabel.map(item => {
            return {
                languageCode: item.languageCode,
                languageName: item.languageName,
                description: '',
                type: 3,
            };
        });
    };
    const handleInit = () => {
        PARAMS.value = [];
        generateParamsArray();
    };

    const handleBlur = (field: Request_API.addSysMultipleLanguageParams) => {
        field.description = field.description.trim();
    };

    generateParamsArray();
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="$t('新增语言')" :handleInit="handleInit" :loading="modalLoading" @submit="submit">
        <CustomForm ref="formRef" :rules="rules" :model="PARAMS" @handle="postData" v-if="PARAMS.length">
            <template v-for="(field, index) in PARAMS">
                <n-form-item
                    v-if="field"
                    :key="index"
                    :label="$t(field.languageName || '')"
                    :path="field.languageCode === 'ZH' ? 'ZH' : undefined"
                    :required="field.languageCode === 'ZH'">
                    <n-input v-model:value="field.description" @blur="handleBlur(field)" />
                </n-form-item>
            </template>
        </CustomForm>
    </CustomModal>
</template>
