<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { postauditOrderById } from '@/api';
    import { useCustomModal, useParams, useCustomForm, useLoading } from '@/hooks';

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
        auditStatus: 0,
        recordRemark: '',
    };

    const { t } = useI18n();
    const { loading: button1, setLoading: setButton1 } = useLoading();
    const { loading: button2, setLoading: setButton2 } = useLoading();
    const { loading: button3, setLoading: setButton3 } = useLoading();

    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增商户语言种类'), t('编辑商户语言种类')],
        id: 'merchantId',
    });
    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.updateAuditOrderByIdParams>(PARAMS, props);

    const postData = async () => {
        console.log('params.value', params.value);
        const { message } = await postauditOrderById({ params: params.value });
        window.$notification?.success({ title: t(message), duration: 1000 });
        showModal.value = false;
        emit('getData');
    };
    const handleButtonClick = async (status: number, type: string) => {
        params.value.auditStatus = status;

        let setLoadingFunction;
        switch (type) {
            case '1':
                setLoadingFunction = setButton1;
                break;
            case '2':
                setLoadingFunction = setButton2;
                break;
            case '3':
                setLoadingFunction = setButton3;
                break;
            default:
                setLoadingFunction = null;
        }

        if (setLoadingFunction) {
            setLoadingFunction(true);
            try {
                await postData();
            } finally {
                setLoadingFunction(false);
            }
        }
    };
    const handleInit = () => (props.curItemdetail.merchantId ? generateParams() : initParams());
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-550" :title="$t('审核订单')" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" @handle="postData">
            <n-form-item :label="$t('订单号')">
                {{ props.curItemdetail.betNo }}
            </n-form-item>
            <n-form-item :label="$t('会员账号')">
                {{ props.curItemdetail.memberName }}
            </n-form-item>
            <n-form-item :label="$t('金额')">
                {{ props.curItemdetail.changeBeforeAmount }}
            </n-form-item>

            <n-form-item :label="$t('备注')" :required="true" path="remarks">
                <CustomInput
                    type="textarea"
                    v-model:value="params.recordRemark"
                    :maxlength="200"
                    :placeholder="$t('200字以内')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
        <template #footer>
            <n-space justify="center">
                <n-button type="warning" @click="handleButtonClick(3, '1')" :loading="button1">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('拒绝') }}
                </n-button>
                <n-button type="success" @click="handleButtonClick(2, '2')" :loading="button2">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('审核通过') }}
                </n-button>
                <n-button type="success" @click="handleButtonClick(4, '3')" :loading="button3">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('审核通过上分') }}
                </n-button>
                <n-button type="warning" @click="showModal = false">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('取消') }}
                </n-button>
            </n-space>
        </template>
    </CustomModal>
</template>
