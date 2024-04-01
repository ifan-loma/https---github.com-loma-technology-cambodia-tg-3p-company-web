<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';
    import { getAgentRelationshipDropdownVo, postsaveAgentRelationship } from '@/api';
    interface Props {
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('创建代理')],
    });

    const PARAMS = {
        agentLevel: 3,
        superiorAgentId: null,
        password: '',
        agentAccount: '',
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS);

    const rules = computed<FormRules>(() => {
        return {
            agentLevel: [{ required: true, message: t('请选择代理级别'), trigger: ['change'], type: 'number' }],
            account: [{ required: true, message: t('请输入代理账号'), trigger: ['blur', 'input'] }],
            password: [{ required: true, message: t('请输入密码'), trigger: ['blur', 'input'] }],
        };
    });
    const optionList = ref([]);
    const close = () => initParams();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            // await putresetPassword({
            //     params: {
            //         id: props.curItemdetail.id,
            //         newPassword: params.value.newPassword,
            //         confirmPassword: params.value.confirmPassword,
            //     },
            // });
            await postsaveAgentRelationship({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };
    const _getAgentRelationshipDropdownVo = async (val: number) => {
        if (val == 3) return;
        const { datas } = await getAgentRelationshipDropdownVo(val);
        console.log('datas', datas);
        optionList.value = datas;
    };
    // _getAgentRelationshipDropdownVo();
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :on-after-leave="close" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="createAgent">
            <n-form-item :label="$t('代理级别')" path="agentLevel">
                <n-radio-group v-model:value="params.agentLevel" @change="_getAgentRelationshipDropdownVo($event.target.value)">
                    <n-space>
                        <n-radio :value="3">{{ $t('总代') }}</n-radio>
                        <n-radio :value="4">{{ $t('区域代理') }}</n-radio>
                        <n-radio :value="5">{{ $t('基础代理') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('总代账号')" path="superiorAgentId" v-show="params.agentLevel !== 3">
                <n-select
                    v-model:value="params.superiorAgentId"
                    :placeholder="$t('请输入代理账号')"
                    :options="optionList"
                    label-field="agentAccount"
                    value-field="agentLevel" />
            </n-form-item>
            <n-form-item :label="$t('代理账号')" path="agentAccount">
                <CustomInput v-model:value="params.agentAccount" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('密码')" path="password">
                <n-input v-model:value="params.password" :placeholder="$t('请输入密码')" type="password" show-password-on="click"></n-input>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
