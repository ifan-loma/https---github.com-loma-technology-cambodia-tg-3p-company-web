<script lang="ts" setup>
    import { postupdateGameCashback } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { NFormItem, NInput, type FormRules } from 'naive-ui';

    interface Props {
        curItemdetail: Partial<Request_API.Game>;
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
    interface PARAMS {
        id: null;
        cashBackRatio: number;
        gameNameCn: string;
        gameVenueName: string;
    }
    const initialParams = {
        id: null,
        cashBackRatio: 0,
        gameNameCn: '',
        gameVenueName: '',
    };

    const { t } = useI18n();
    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {});
    const { formRef, submit } = useCustomForm();
    const { params, generateParams } = useParams<PARAMS>(initialParams, props);

    const rules: FormRules = {
        cashBackRatio: {
            required: true,
            message: t('please_enter'),
            trigger: ['input', 'blur'],
            type: 'number',
        },
    };

    const _postData = async () => {
        setModalLoading(true);
        try {
            await postupdateGameCashback('cashback')({ params: { cashBackRatio: params.value.cashBackRatio, id: Number(params.value.id) } });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        // props.curItemdetail.id ? generateParams() : initParams();
        generateParams();
    };
</script>

<template>
    <CustomModal class="w-500" v-model:show="showModal" :title="$t('washing_code')" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="_postData">
            <n-form-item :label="$t('venue_name')">
                <n-input v-model:value="params.gameNameCn" :placeholder="$t('please_enter')" :disabled="true" />
            </n-form-item>
            <n-form-item :label="$t('game_name')">
                <n-input v-model:value="params.gameVenueName" :placeholder="$t('please_enter')" :disabled="true" />
            </n-form-item>
            <n-form-item :label="$t('wash_code')" path="cashBackRatio">
                <n-input-number v-model:value="params.cashBackRatio" :placeholder="$t('please_enter')" :precision="2" :max="100" :showButton="false">
                    <template #suffix>%</template>
                </n-input-number>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
