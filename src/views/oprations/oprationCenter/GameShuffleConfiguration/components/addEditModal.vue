<script lang="ts" setup>
    import { type FormRules, type FormItemRule, NFormItem, NInput } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { postsaveUpdateUser } from '@/api';

    interface Props {
        curItemdetail: Partial<Request_API.UsersListResult>;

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
        gameVenueName: '',
        cashbackRatio: '',
    };

    const { t } = useI18n();
    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {});
    const { formRef, submit } = useCustomForm();
    const { params, initParams, cloneParams, generateParams } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        cashbackRatio: {
            required: true,
            message: t('请输入'),
            trigger: ['input', 'blur'],
            type: 'number',
        },
    };
    const validatePasswordSame = (rule: FormItemRule, value: string) => value === params.value.password;

    const _postData = async () => {
        setModalLoading(true);
        try {
            const cloneparams = cloneParams();
            delete cloneparams.confirmPassword;
            await postsaveUpdateUser({
                params: cloneparams,
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        props.curItemdetail.id ? generateParams() : initParams();
    };
</script>

<template>
    <CustomModal class="w-500" v-model:show="showModal" :title="$t('洗码配置编辑')" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="_postData">
            <n-form-item :label="$t('场馆名称')" path="userName">
                <n-input v-model:value="params.userName" :placeholder="$t('请输入')" :disabled="true" />
            </n-form-item>
            <n-form-item :label="$t('游戏名称')" path="userName">
                <n-input v-model:value="params.userName" :placeholder="$t('请输入')" :disabled="true" />
            </n-form-item>
            <n-form-item :label="$t('洗码比例')" path="cashbackRatio">
                <n-input-number v-model:value="params.cashbackRatio" :placeholder="$t('请输入')" :precision="2" :max="100" :showButton="false">
                    <template #suffix>%</template>
                </n-input-number>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
