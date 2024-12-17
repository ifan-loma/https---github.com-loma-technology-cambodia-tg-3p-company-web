<script lang="tsx" setup>
    import { approvalErrorOrder } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { getLocal } from '@/utils/storage';
    import { useUserStore } from '@/store';
    const userStore = useUserStore();

    const { t } = useI18n();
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
        curItemdetail: {} as any,
    });
    const emit = defineEmits<Emits>();

    const PARAMS = {
        orderNo: '',
        memberId: '',
        status: 2,
        remark: '',
    };

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('Abnormal_order_revie')],
    });

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS);

    const createhandle = async () => {
        setModalLoading(true);
        try {
            const res = await approvalErrorOrder({
                params: params.value,
            });
            window.$notification?.success({ title: res.message, duration: 1000 });
            userStore.setwsData({
                data: {
                    orderType: 1,
                    pendingOrderCnt: getLocal('abnormalorderNumber') - 1,
                },
                type: 1,
            });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    watch(
        () => props.show,
        o => {
            if (o) {
                initParams();
                params.value.orderNo = props.curItemdetail.orderNo;
                params.value.memberId = props.curItemdetail.memberId;
            }
        },
    );
</script>

<template>
    <n-drawer v-model:show="showModal" width="550" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" @handle="createhandle" label-placement="top" label-align="left">
                <n-form-item :label="$t('status')" path="status" required>
                    <n-radio-group v-model:value="params.status">
                        <n-space>
                            <n-radio :value="2">{{ $t('audit_approved') }}</n-radio>
                            <n-radio :value="1">{{ $t('audit_rejected') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item>
                <n-form-item :label="$t('remark')" path="remark">
                    <CustomInput
                        type="textarea"
                        v-model:value="params.remark"
                        :maxlength="100"
                        :placeholder="$t('within_100')"
                        :autosize="{
                            minRows: 4,
                            maxRows: 6,
                        }"
                        show-count />
                </n-form-item>
            </CustomForm>
            <template #footer>
                <div class="w-100% f-c-c">
                    <n-button type="primary" @click="submit" :loading="modalLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
</template>
