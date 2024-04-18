<script setup lang="ts">
    import { postsaveAgentCommissionRate } from '@/api';
    import { useCustomForm, useCustomModal } from '@/hooks';
    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
        curItemdetail: {},
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('代理返利比例')],
    });

    const params = ref<any>({
        gameVenueRebate: [] as {
            venueId: number | null | undefined;
            rebateRatio: number | null | undefined;
            gameVenueNameCn: string | undefined;
        }[],
    });

    const { formRef, submit } = useCustomForm();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            await postsaveAgentCommissionRate({ params: params.value.gameVenueRebate });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
            ('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        params.value.gameVenueRebate = props.curItemdetail.map((item: any) => ({ ...item }));
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :handleInit="handleInit" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" @handle="createAgent">
            <template v-if="params.gameVenueRebate.length">
                <n-form-item
                    v-for="(item, index) in params.gameVenueRebate"
                    :key="index"
                    :label="item.gameVenueNameCn"
                    :required="true"
                    :path="`gameVenueRebate[${index}].rebateRatio`"
                    :rule="{
                        required: true,
                        message: `${$t('请输入')}`,
                        trigger: ['input', 'blur'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="item.rebateRatio" :precision="2" :min="0" :max="99" :showButton="false">
                        <template #suffix>%</template>
                    </n-input-number>
                </n-form-item>
            </template>
        </CustomForm>
    </CustomModal>
</template>
