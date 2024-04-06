<script setup lang="ts">
    import { type FormRules } from 'naive-ui';
    // import createAgentSuccess from './createAgentSuccess.vue';
    import { useCustomForm, useCustomModal, useParams, useLoading } from '@/hooks';
    import { getAgentRelationshipDropdownVo, postsaveAgentRelationship } from '@/api';

    interface Props {
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
    });

    const emit = defineEmits<Emits>();

    const showDetails = ref(false);
    const currentItem = ref({ password: '', agentAccount: '', agentLevel: 0 });
    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('创建代理')],
    });

    const PARAMS: Request_API.SaveAgentRelationshipParams = {
        agentLevel: 3,
        superiorAgentId: 0,
        password: '',
        agentAccount: '',
    };

    const { formRef, submit, restoreValidation } = useCustomForm();
    const { params, initParams } = useParams(PARAMS);
    const { loading, setLoading } = useLoading();

    const rules = computed<FormRules>(() => {
        return {
            agentLevel: [{ required: true, message: t('请选择代理级别'), trigger: ['change'], type: 'number' }],
            superiorAgentId: [{ required: true, message: t('请选择代理级别'), trigger: ['change'], type: 'number' }],
            agentAccount: [
                { required: true, message: t('请输入代理账号'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('新密码必须包含5至15位字母和数字的组合'),
                    trigger: 'blur',
                },
            ],
            password: [
                { required: true, message: t('请确认密码'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('新密码必须包含5至15位字母和数字的组合'),
                    trigger: 'blur',
                },
            ],
        };
    });
    const options = ref<Request_API.GetAgentRelationshipDropdownVoRes[]>([]);
    const close = () => initParams();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            await postsaveAgentRelationship({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            showDetails.value = true;
            currentItem.value.password = params.value.password;
            currentItem.value.agentAccount = params.value.agentAccount;
            currentItem.value.agentLevel = params.value.agentLevel;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };
    const handleChange = async (val: number) => {
        params.value.agentAccount = '';
        params.value.password = '';
        restoreValidation();
        if (val == 3) {
            params.value.superiorAgentId = 0;
            return;
        }
        try {
            params.value.superiorAgentId = null;
            setLoading(true);
            const { datas } = await getAgentRelationshipDropdownVo(val - 1);
            options.value = datas;
        } finally {
            setLoading(false);
        }
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :on-after-leave="close" @submit="submit" class="w-600">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="createAgent">
            <n-form-item :label="$t('代理级别')" path="agentLevel">
                <n-radio-group v-model:value="params.agentLevel" @change="handleChange($event.target.value)">
                    <n-space>
                        <n-radio :value="3">{{ $t('总代') }}</n-radio>
                        <n-radio :value="4">{{ $t('区域代理') }}</n-radio>
                        <n-radio :value="5">{{ $t('基础代理') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('总代账号')" path="superiorAgentId" v-if="params.agentLevel === 4">
                <n-select
                    filterable
                    v-model:value="params.superiorAgentId"
                    :options="options"
                    label-field="agentAccount"
                    value-field="id"
                    :loading="loading" />
            </n-form-item>
            <n-form-item :label="$t('区域代账号')" path="superiorAgentId" v-if="params.agentLevel === 5">
                <n-select
                    filterable
                    v-model:value="params.superiorAgentId"
                    :options="options"
                    label-field="agentAccount"
                    value-field="id"
                    :loading="loading" />
            </n-form-item>
            <n-form-item :label="$t('代理账号')" path="agentAccount">
                <CustomInput v-model:value="params.agentAccount" :placeholder="$t('请输入代理账号')" :maxlength="15" />
            </n-form-item>
            <n-form-item :label="$t('密码')" path="password">
                <n-input
                    v-model:value="params.password"
                    :placeholder="$t('请输入密码')"
                    type="password"
                    show-password-on="click"
                    :maxlength="15"></n-input>
            </n-form-item>
        </CustomForm>
    </CustomModal>
    <!-- <createAgentSuccess :curItemdetail="currentItem" v-model:show="showDetails" /> -->
</template>
