<script lang="ts" setup>
    import { saveCommandGameGroup } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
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
    const { params, initParams, generateParams } = useParams(PARAMS, props);

    const title = computed(() => (!isEdit.value ? t('bot_command') : t('edit_bot_commands')));

    const validator = (rule: FormItemRule, value: string, callback: any) => {
        {
            let arr: any[] = [];
            const startDatas = [...props.commandData.instructionList.filter((item: any) => ['DEPOSIT', 'WITHDRAW'].includes(item.instructionName))];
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
            const cloneParams = props.commandData.instructionList.length
                ? {
                      ...props.commandData,
                      instructionList: props.commandData.instructionList.map((item: any) => {
                          if (item.instructionCode === 'DEPOSIT') {
                              return {
                                  ...item,
                                  instructionName: params.value.depositInstruction,
                              };
                          }
                          if (item.instructionCode === 'WITHDRAW') {
                              return {
                                  ...item,
                                  instructionName: params.value.withdrawalInstruction,
                              };
                          }
                          return item;
                      }),
                  }
                : {
                      ...props.commandData,
                      instructionList: [
                          {
                              buttonName: null,
                              id: 0,
                              instructionCode: 'DEPOSIT',
                              instructionId: 9,
                              instructionName: params.value.depositInstruction,
                              remark: null,
                          },
                          {
                              buttonName: null,
                              id: 0,
                              instructionCode: 'WITHDRAW',
                              instructionId: 10,
                              instructionName: params.value.withdrawalInstruction,
                              remark: null,
                          },
                      ],
                  };
            await saveCommandGameGroup({
                // params: {
                //     ...props.commandData,
                //     instructionList: props.commandData.instructionList.map((item: any) => {
                //         if (item.instructionCode === 'DEPOSIT') {
                //             item.instructionName = params.value.depositInstruction;
                //         }
                //         if (item.instructionCode === 'WITHDRAW') {
                //             item.instructionName = params.value.withdrawalInstruction;
                //         }
                //         return item;
                //     }),
                // },
                params: {
                    cloneParams,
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
        if (props.commandData.replayConfigCoList) {
            console.log('props.commandData', props.commandData);
        } else {
            initParams();
        }
    };
</script>
<template>
    {{ console.log('props.commandData', props.commandData) }}
    {{ console.log('parmas', params) }}
    <CustomModal class="w-800" v-model:show="showModal" :loading="modalLoading" :title="title" :handleInit="handleInit" @submit="submit">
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
            <!-- <div class="text-center mt-24">
                <n-button :on-click="saveConfig" type="success" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" :size="16" />
                    </template>
                    {{ t('保存') }}
                </n-button>
            </div> -->
        </CustomForm>
    </CustomModal>
</template>
