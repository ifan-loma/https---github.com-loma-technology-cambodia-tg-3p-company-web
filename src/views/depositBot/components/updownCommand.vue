<script lang="ts" setup>
    import { _postSaveTelegramBot, _postUpdateTelegramBot, _postgetTelegramBotById } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.menuResult>;
        dataList: any[];
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        type: 4,
        token: '',
        botName: '',
        botPath: '',
    };

    const { t } = useI18n();
    const { modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, initParams, generateParams } = useParams(PARAMS, props);

    const type = [
        {
            label: t('用于投注群配置的机器人'),
            value: 4,
        },
    ];
    const title = computed(() => (!isEdit.value ? t('add_bot') : t('edit_bot')));

    const rules = computed<FormRules>(() => {
        return {
            botPath: {
                required: true,
                trigger: ['input', 'blur'],
                message: t('please_enter_botpath'),
            },
            token: {
                required: true,
                trigger: ['input', 'blur'],
                message: t('please_enter_token'),
            },
            botName: {
                required: true,
                trigger: ['input', 'blur'],
                message: t('please_enter_botname'),
            },
        };
    });

    const handleConfirm = async () => {
        setModalLoading(true);
        try {
            isEdit.value ? await _postUpdateTelegramBot({ params: params.value }) : await _postSaveTelegramBot({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = async () => {
        if (props.curItemdetail.id) {
            params.value.id = props.curItemdetail.id;
            const { datas } = await _postgetTelegramBotById(props.curItemdetail.id);
            params.value.registerStatus = datas.registerStatus;
            params.value.merchantId = datas.merchantId;
            params.value.merchantName = datas.merchantName;
            params.value.status = datas.status;
            generateParams();
        } else {
            initParams();
        }
    };
</script>
<template>
    <CustomModal class="w-600" v-model:show="showModal" :loading="modalLoading" :title="title" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="handleConfirm">
            <n-form-item :label="$t('bot name')" path="botName">
                <CustomInput v-model:value="params.botName" />
            </n-form-item>
            <n-form-item :label="$t('both path')" path="botPath">
                <CustomInput v-model:value="params.botPath" :disabled="isEdit" />
            </n-form-item>
            <n-form-item :label="$t('bot token ')" path="token">
                <CustomInput v-model:value="params.token" :disabled="isEdit" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
