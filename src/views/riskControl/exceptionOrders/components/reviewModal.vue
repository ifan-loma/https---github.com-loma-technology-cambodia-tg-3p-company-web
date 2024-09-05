<script lang="ts" setup>
    import { gameBetAbnormalRecordAuditOrderById } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: null,
        auditStatus: 2,
        recordRemark: '',
    };

    const { t } = useI18n();
    const statusList = ref([
        {
            label: t('audit_approved'),
            value: 2,
        },
        {
            label: t('audit_rejected'),
            value: 3,
        },
        {
            label: t('audit_approved_for'),
            value: 4,
        },
    ]);
    const { modalLoading, showModal, title } = useCustomModal(props, emit, {
        title: [t('review_orders')],
    });

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<Request_API.updateAuditOrderByIdParams>(PARAMS, props);

    const postData = async () => {
        try {
            await gameBetAbnormalRecordAuditOrderById({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } catch (err) {
            console.error(err);
        }
    };

    const handleInit = () => (params.value.id = props.curItemdetail.id);
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" @handle="postData">
            <n-form-item :label="$t('order_number')">{{ props.curItemdetail.betNo ?? '--' }}</n-form-item>
            <n-form-item :label="$t('member_account_')">{{ props.curItemdetail.memberName ?? '--' }}</n-form-item>
            <n-form-item :label="$t('amount')">{{ props.curItemdetail.changeAmount ?? '--' }}</n-form-item>
            <n-form-item :label="$t('review_status')">
                <n-select v-model:value="params.auditStatus" :options="statusList" />
            </n-form-item>
            <n-form-item :label="$t('remarks_')" path="remarks">
                <CustomInput
                    type="textarea"
                    v-model:value="params.recordRemark"
                    :maxlength="200"
                    :placeholder="$t('please_enter_remarks')"
                    show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
