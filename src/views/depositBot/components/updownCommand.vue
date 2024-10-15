<script lang="ts" setup>
    import { saveCommandGameGroup } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { type FormRules, FormItemRule } from 'naive-ui';

    interface Props {
        show: boolean;
        commandData: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const PARAMS = {
        depositInstruction: '',
        withdrawalInstruction: '',
        depositWithDrawRemark: '',
    };
    const { modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params } = useParams(PARAMS, props);

    const title = computed(() => (!isEdit.value ? t('bot_command') : t('edit_bot_commands')));

    const validator = (rule: FormItemRule, value: string, callback: any) => {
        {
            let arr: any[] = [];
            const startDatas = [...props.commandData.instructionList.filter((item: any) => [9, 10].includes(item.instructCode))];
            startDatas.map(item => {
                const arr1 = item.instructionName.split('|').map((instructionName: string) => {
                    return instructionName;
                });
                arr = [...arr, ...arr1];
            });

            const arr2 = value.split('|');
            const lastValue = arr2[arr2.length - 1];

            if (lastValue == '' && value !== '') {
                callback(t('指令格式输入有误'));
            }
            arr2.forEach((item: string) => {
                if (arr.filter(e => e === item).length >= 2) {
                    callback(t('不能包含重复的指令'));
                }
            });
            return true;
        }
    };

    const rules = computed<FormRules>(() => {
        return {
            depositInstruction: [
                {
                    required: true,
                    type: 'string',
                    trigger: ['blur', 'input'],
                    validator: validator,
                },
            ],
            withdrawalInstruction: [
                {
                    required: true,
                    type: 'string',
                    trigger: ['blur', 'input'],
                    message: t('下分指令不能为空'),
                    validator: validator,
                },
            ],
        };
    });

    const handleConfirm = async () => {
        setModalLoading(true);
        try {
            const cloneParams = cloneDeep(props.commandData);

            cloneParams.depositWithDrawRemark = params.value.depositWithDrawRemark;

            cloneParams.instructionList =
                props.commandData.instructionList && props.commandData.instructionList.length
                    ? cloneParams.instructionList.map((item: any) => {
                          if (item.instructionId === 9) {
                              return {
                                  ...item,
                                  instructCode: 'DEPOSIT',
                                  instructionName: params.value.depositInstruction,
                              };
                          }
                          if (item.instructionId === 10) {
                              return {
                                  ...item,
                                  instructCode: 'WITHDRAW',
                                  instructionName: params.value.withdrawalInstruction,
                              };
                          }
                          return item;
                      })
                    : [
                          {
                              buttonName: null,
                              instructCode: 'DEPOSIT',
                              instructionId: 9,
                              instructionName: params.value.depositInstruction,
                              remark: null,
                          },
                          {
                              buttonName: null,
                              instructCode: 'WITHDRAW',
                              instructionId: 10,
                              instructionName: params.value.withdrawalInstruction,
                              remark: null,
                          },
                      ];

            await saveCommandGameGroup({
                params: {
                    ...cloneParams,
                },
            });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = async () => {
        params.value.depositWithDrawRemark = props.commandData.depositWithDrawRemark;
        if (props.commandData.instructionList) {
            params.value.depositInstruction = props.commandData.instructionList.find((item: any) => item.instructionId === 9).instructionName;
            params.value.withdrawalInstruction = props.commandData.instructionList.find((item: any) => item.instructionId === 10).instructionName;
        }
    };

    watch(
        () => showModal.value,
        o => {
            handleInit();
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="800">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="handleConfirm">
                <n-space class="mb-20">
                    <div class="font-bold text-16">{{ $t('上下分指令') }}</div>
                </n-space>
                <n-row :gutter="[32, 16]">
                    <n-col :span="11">
                        <n-form-item :label="$t('上分')" label-placement="top" label-align="center" path="depositInstruction">
                            <CustomInput
                                v-model:value="params.depositInstruction"
                                type="textarea"
                                :placeholder="$t('请输入')"
                                :autosize="{
                                    minRows: 3,
                                    maxRows: 5,
                                }" />
                        </n-form-item>
                        <n-form-item :label="$t('下分')" label-placement="top" label-align="left" path="withdrawalInstruction">
                            <CustomInput
                                v-model:value="params.withdrawalInstruction"
                                type="textarea"
                                :placeholder="$t('请输入')"
                                :autosize="{
                                    minRows: 3,
                                    maxRows: 5,
                                }" />
                        </n-form-item>
                    </n-col>
                    <n-col :span="13">
                        <n-form-item :label="$t('规则说明')" label-placement="top" label-align="left">
                            <CustomInput
                                v-model:value="params.depositWithDrawRemark"
                                type="textarea"
                                :placeholder="$t('请输入')"
                                :autosize="{
                                    minRows: 10,
                                    maxRows: 10,
                                }" />
                        </n-form-item>
                    </n-col>
                </n-row>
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
