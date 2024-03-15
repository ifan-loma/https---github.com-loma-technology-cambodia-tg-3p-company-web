<script lang="ts" setup>
    import { type FormRules, NFormItem, NInput } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { postupdateGameCashback } from '@/api';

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
            message: t('请输入'),
            trigger: ['input', 'blur'],
            type: 'number',
        },
    };

    const _postData = async () => {
        setModalLoading(true);
        try {
            await postupdateGameCashback('cashback')({ params: { cashBackRatio: params.value.cashBackRatio, id: Number(params.value.id) } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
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
    <CustomModal class="w-500" v-model:show="showModal" :title="$t('洗码配置编辑')" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="_postData">
            <n-form-item :label="$t('场馆名称')">
                <n-input v-model:value="params.gameNameCn" :placeholder="$t('请输入')" :disabled="true" />
            </n-form-item>
            <n-form-item :label="$t('游戏名称')">
                <n-input v-model:value="params.gameVenueName" :placeholder="$t('请输入')" :disabled="true" />
            </n-form-item>
            <n-form-item :label="$t('洗码比例')" path="cashBackRatio">
                <n-input-number v-model:value="params.cashBackRatio" :placeholder="$t('请输入')" :precision="2" :max="100" :showButton="false">
                    <template #suffix>%</template>
                </n-input-number>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
