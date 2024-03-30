<!--
 * @Author: your name
 * @Date: 2024-03-16 17:23:42
 * @LastEditors: your name
 * @LastEditTime: 2024-03-30 16:49:55
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\exceptionOrders\components\reviewModal.vue
-->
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
            label: t('审核通过'),
            value: 2,
        },
        {
            label: t('审核拒绝'),
            value: 3,
        },
        {
            label: t('审核通过上分'),
            value: 4,
        },
    ]);
    const { modalLoading, showModal, title } = useCustomModal(props, emit, {
        title: [t('审核订单')],
    });

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<Request_API.updateAuditOrderByIdParams>(PARAMS, props);

    const postData = async () => {
        try {
            await gameBetAbnormalRecordAuditOrderById({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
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
            <n-form-item :label="$t('订单号')">{{ props.curItemdetail.betNo ?? '--' }}</n-form-item>
            <n-form-item :label="$t('会员账号')">{{ props.curItemdetail.memberName ?? '--' }}</n-form-item>
            <n-form-item :label="$t('金额')">{{ props.curItemdetail.changeAmount ?? '--' }}</n-form-item>
            <n-form-item :label="$t('审核状态')">
                <n-select v-model:value="params.auditStatus" :options="statusList" />
            </n-form-item>
            <n-form-item :label="$t('备注')" path="remarks">
                <CustomInput type="textarea" v-model:value="params.recordRemark" :maxlength="200" :placeholder="$t('请输入备注')" show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
