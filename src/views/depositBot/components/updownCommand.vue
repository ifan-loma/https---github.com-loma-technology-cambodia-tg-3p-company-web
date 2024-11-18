<script lang="ts" setup>
    import { saveCommandGameGroup } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { cloneDeep } from 'lodash-es';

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

    // const validator = (rule: FormItemRule, value: string, callback: any) => {
    //     {
    //         let arr: any[] = [];
    //         const startDatas = [...props.commandData.instructionList.filter((item: any) => [9, 10].includes(item.instructCode))];
    //         startDatas.map(item => {
    //             const arr1 = item.instructionName.split('|').map((instructionName: string) => {
    //                 return instructionName;
    //             });
    //             arr = [...arr, ...arr1];
    //         });

    //         const arr2 = value.split('|');
    //         const lastValue = arr2[arr2.length - 1];

    //         if (lastValue == '' && value !== '') {
    //             callback(t('指令格式输入有误'));
    //         }
    //         arr2.forEach((item: string) => {
    //             if (arr.filter(e => e === item).length >= 2) {
    //                 callback(t('不能包含重复的指令'));
    //             }
    //         });
    //         return true;
    //     }
    // };

    const validator = (rule: any, value: string, callback: (error?: string) => void) => {
        if (!value || value.trim() === '') {
            callback(t('This_field_cannot_be_empty'));
            return;
        }

        try {
            const currentFieldId = rule.path === 'depositInstruction' ? 9 : 10;

            const existingInstructions =
                props.commandData?.instructionList
                    ?.filter((item: any) => [9, 10].includes(item.instructCode) && item.instructionId !== currentFieldId)
                    ?.flatMap((item: any) => item.instructionName?.split('|') || []) || [];

            const currentInstructions = value.split('|').filter(Boolean);
            if (value.endsWith('|')) {
                callback(t('The_instruction_format_input_is_wrong'));
                return;
            }

            const allInstructions = [...existingInstructions, ...currentInstructions];
            const duplicates = allInstructions.filter((item, index) => item && allInstructions.indexOf(item) !== index);

            if (duplicates.length > 0) {
                callback(t('Cannot_include_duplicate_instructions'));
                return;
            }

            callback();
        } catch (error) {
            console.error('Validation error:', error);
            callback(t('Verify_errors_please_check_in_the_input_format'));
        }
    };

    const rules = computed(() => {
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

            console.log(cloneParams);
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
        } else {
            params.value.depositInstruction = '';
            params.value.withdrawalInstruction = '';
        }
    };

    watch(
        () => showModal.value,
        n => {
            handleInit();
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="550" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="handleConfirm">
                <n-form-item :label="$t('recharge')" label-placement="top" label-align="center" path="depositInstruction">
                    <CustomInput
                        v-model:value="params.depositInstruction"
                        type="textarea"
                        :placeholder="$t('recharge')"
                        :autosize="{
                            minRows: 3,
                            maxRows: 5,
                        }" />
                </n-form-item>
                <n-form-item :label="$t('Withdrawal')" label-placement="top" label-align="left" path="withdrawalInstruction">
                    <CustomInput
                        v-model:value="params.withdrawalInstruction"
                        type="textarea"
                        :placeholder="$t('Withdrawal')"
                        :autosize="{
                            minRows: 3,
                            maxRows: 5,
                        }" />
                </n-form-item>
                <n-form-item :label="$t('Rules')" label-placement="top" label-align="left">
                    <CustomInput
                        v-model:value="params.depositWithDrawRemark"
                        type="textarea"
                        :placeholder="$t('Rules')"
                        :autosize="{
                            minRows: 10,
                            maxRows: 10,
                        }" />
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
