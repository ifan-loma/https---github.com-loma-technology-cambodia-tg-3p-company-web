<script setup lang="tsx">
    import { FormInst, FormItemRule, FormRules, NButton, NSpace } from 'naive-ui';
    import TheIcon from '~/src/components/custom/TheIcon.vue';
    import { useLoading } from '@/hooks';
    // import { saveCommandGameGroup } from '@/api';

    interface Props {
        lang: number;
        telegramGroupId: number;
        gameType: number;
        commandData: any;
    }

    const props = defineProps<Props>();

    const emit = defineEmits(['showGameSettingModal']);

    const { t } = useI18n();

    const { loading, startLoading, endLoading } = useLoading();

    interface paramsType {
        depositInstruction: string;
        withdrawalInstruction: string;
        depositWithDrawRemark: string;
    }

    const formRef: Ref<FormInst | null> = ref(null);

    const params = ref<paramsType>({
        depositInstruction: props.commandData.instructionList.find((item: any) => item.instructionCode === 'DEPOSIT').instructionName,
        withdrawalInstruction: props.commandData.instructionList.find((item: any) => item.instructionCode === 'WITHDRAW').instructionName,
        depositWithDrawRemark: props.commandData.depositWithDrawRemark,
    });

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

    const saveConfig = () => {
        formRef.value?.validate(async errors => {
            if (!errors) {
                startLoading();
                try {
                    await saveCommandGameGroup({
                        params: {
                            ...props.commandData,
                            instructionList: props.commandData.instructionList.map((item: any) => {
                                if (item.instructionCode === 'DEPOSIT') {
                                    item.instructionName = params.value.depositInstruction;
                                }
                                if (item.instructionCode === 'WITHDRAW') {
                                    item.instructionName = params.value.withdrawalInstruction;
                                }
                                return item;
                            }),
                        },
                    });
                    window.$notification?.success({ title: t('修改成功'), duration: 1000 });
                    endLoading();
                    emit('showGameSettingModal');
                } catch (error) {
                    endLoading();
                }
            }
        });
    };
</script>

<template>
    <div class="p-16 w-100%">
        <n-form require-mark-placement="right-hanging" label-width="auto" size="medium" ref="formRef" :rules="rules" :model="params">
            <n-space class="mb-20">
                <div class="font-bold text-16">{{ $t('上下分指令') }}</div>
            </n-space>
            <n-row :gutter="[32, 16]">
                <n-col :span="11">
                    <n-form-item :label="$t('上分')" label-placement="top" label-align="center" path="depositInstruction">
                        <n-input
                            v-model:value="params.depositInstruction"
                            type="textarea"
                            :placeholder="$t('请输入')"
                            :autosize="{
                                minRows: 3,
                                maxRows: 5,
                            }" />
                    </n-form-item>
                    <n-form-item :label="$t('下分')" label-placement="top" label-align="left" path="withdrawalInstruction">
                        <n-input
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
                        <n-input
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
            <div class="text-center mt-24">
                <n-button :on-click="saveConfig" type="success" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" :size="16" />
                    </template>
                    {{ t('保存') }}
                </n-button>
            </div>
        </n-form>
    </div>
</template>
