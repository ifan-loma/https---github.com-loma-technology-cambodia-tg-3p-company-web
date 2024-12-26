<script lang="tsx" setup>
    import { updateRemarks } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';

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
        id: '',
        remark: '',
    };

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('Modify_the_notes_information')],
    });

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS);

    const createhandle = async () => {
        setModalLoading(true);
        try {
            const res = await updateRemarks({
                params: params.value,
            });
            window.$notification?.success({ title: res.message, duration: 1000 });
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
                params.value.id = props.curItemdetail.id;
                params.value.remark = props.curItemdetail.remark;
            }
        },
    );
</script>

<template>
    <n-drawer v-model:show="showModal" width="550" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" @handle="createhandle" label-placement="top" label-align="left">
                <n-form-item :label="$t('remark')" path="remark">
                    <CustomInput
                        type="textarea"
                        v-model:value="params.remark"
                        :maxlength="100"
                        :placeholder="$t('within_100')"
                        :autosize="{
                            minRows: 6,
                            maxRows: 8,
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
