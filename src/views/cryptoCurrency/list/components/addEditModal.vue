<script lang="tsx" setup>
    import { updateVitrtualCoin } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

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
        id: undefined,
        coinName: '', //虚拟币名称 virtual name
        virtualCoinIcon: '', //虚拟币钱包图标 Virtual currency wallet icon
        isEnabled: 1, //状态 0:禁用,1:启用
        remarks: '', //备注
        coinProtocols: [
            {
                protocols: '',
            },
        ] as any,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('New_virtual_currency'), t('Edit_virtual_currency')],
    });

    const { formRef, submit, validate } = useCustomForm();

    const { params, initParams } = useParams(PARAMS, props);

    const rules: FormRules = {
        coinName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('The_name_of_the_virtual_currency_cannot_be_empty'),
            },
        ],
        virtualCoinIcon: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('The_virtual_currency_icon_cannot_be_empty'),
            },
        ],
        isEnabled: [
            {
                type: 'number',
                required: true,
                trigger: ['change'],
                message: t('The_status_of_virtual_currency_cannot_be_empty'),
            },
        ],
        protocols: [
            {
                type: 'array',
                required: true,
                trigger: ['change'],
                message: t('The_virtual_currency_agreement_cannot_be_empty'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await updateVitrtualCoin({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInitParams = () => {
        initParams();
    };

    const handleInit = () => {
        if (props.curItemdetail.id) {
            params.value = {
                id: props.curItemdetail.id,
                coinName: props.curItemdetail.coinName, //虚拟币名称 virtual name
                virtualCoinIcon: props.curItemdetail.virtualCoinIcon, //虚拟币钱包图标 Virtual currency wallet icon
                isEnabled: props.curItemdetail.isEnabled, //状态 0:禁用,1:启用
                remarks: props.curItemdetail.remarks, //备注
                coinProtocols: props.curItemdetail.coinProtocolsList,
            };
        } else {
            handleInitParams();
        }
    };

    const handleCreate = () => {
        if (params.value.coinProtocols.length) {
            const isEmpty = params.value.coinProtocols.find((v: any) => v.protocols === '');
            if (!isEmpty) {
                params.value.coinProtocols.push({
                    protocols: '',
                });
            } else {
                window.$message?.error(t('Please_enter_the_virtual_currency_protocol'));
            }
        } else {
            params.value.coinProtocols.push({
                protocols: '',
            });
        }
    };

    const handleDelete = (index: number) => {
        if (params.value.coinProtocols.length > 1) {
            params.value.coinProtocols.splice(index, 1);
        }
    };

    watch(
        () => showModal.value,
        (n: any) => {
            if (n) handleInit();
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="550" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" label-placement="top" label-align="left">
                <n-form-item :label="$t('Virtual_currency_name')" path="coinName">
                    <CustomInput v-model:value="params.coinName" :placeholder="$t('Virtual_currency_name')" clearable />
                </n-form-item>
                <n-form-item :label="$t('Virtual_currency_protocol')" required>
                    <div class="flex flex-col w-100%">
                        <n-form-item
                            class="flex flex-col"
                            v-for="(item, index) in params.coinProtocols"
                            :key="index"
                            :path="`coinProtocols[${index}].protocols`"
                            :rule="{
                                required: true,
                                message: $t('The_virtual_currency_agreement_cannot_be_empty'),
                                trigger: ['input', 'blur'],
                            }">
                            <CustomInput v-model:value="item.protocols" :placeholder="$t('Virtual_currency_protocol')" class="!w-100%" />
                            <IconButton
                                @click="handleDelete(index)"
                                :text="$t('delete')"
                                icon="ant-design:delete-outlined"
                                type="error"
                                class="ml-8"
                                v-if="params.coinProtocols.length > 1" />
                        </n-form-item>
                        <n-button type="info" @click="handleCreate" circle size="small">
                            <template #icon>
                                <TheIcon icon="ant-design:plus-outlined" />
                            </template>
                        </n-button>
                    </div>
                </n-form-item>
                <n-form-item :label="$t('Virtual_currency_icon')" path="virtualCoinIcon">
                    <Customupload v-model:src="params.virtualCoinIcon" @finish="validate" />
                    <div class="text-12 color-#d03030">
                        {{ $t('please_upload_an_image') }}
                        {{ $t('image_size') }}
                    </div>
                </n-form-item>
                <n-form-item :label="$t('status')" path="isEnabled">
                    <n-radio-group v-model:value="params.isEnabled">
                        <n-space>
                            <n-radio :value="1" :label="$t('enable')"></n-radio>
                            <n-radio :value="0" :label="$t('disable')"></n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item>

                <n-form-item :label="$t('remark')">
                    <CustomInput
                        type="textarea"
                        v-model:value="params.remarks"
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
