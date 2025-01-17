<script lang="ts" setup>
    import { postsaveapplicationSetting } from '@/api';
    import { useCustomForm, useLoading, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';
    import notSendPhoneCode from './notSendPhoneCode/index.vue';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const PARAMS = {
        smsValidity: null,
        numberSmsPerIp: null,
        windowMinutes: null,
        windowMaxNum: null,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        smsValidity: [
            {
                required: true,
                message: t('The_validity_period_of_the_SMS_verification_code_cannot_be_empty'),
                trigger: ['blur', 'input'],
                type: 'number',
            },
        ],
        numberSmsPerIp: [
            {
                required: true,
                message: t('The_number_of_SMS_messages_sent_per_IP_per_day_cannot_be_empty'),
                trigger: ['blur', 'input'],
                type: 'number',
            },
        ],
        windowMinutes: [
            {
                required: true,
                message: t('Cant_be_empty'),
                trigger: ['blur', 'input'],
                type: 'number',
            },
        ],
        windowMaxNum: [
            {
                required: true,
                message: t('Cant_be_empty'),
                trigger: ['blur', 'input'],
                type: 'number',
            },
        ],
    };

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('SMS')({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            emit('getData');
        } finally {
            setLoading(false);
        }
    };
    const _gerateParams = () => {
        if (props.curItemdetail) {
            for (const key in params.value) {
                params.value[key] = Number(props.curItemdetail[key]);
            }
        }
    };

    watch(
        () => props.curItemdetail,
        n => {
            if (n) {
                _gerateParams();
            }
        },
        {
            deep: true,
        },
    );
</script>

<template>
    <n-card class="flex-1">
        <h1 class="flex-y-center text-20 mb-25">
            <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
            {{ props.label }}
        </h1>
        <n-grid :cols="24">
            <n-gi :span="11">
                <n-space vertical size="large">
                    <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" label-placement="top" label-align="left">
                        <n-grid :cols="2">
                            <n-form-item-gi :label="$t('SMS_verification_code_validity_period')" :required="true" path="smsValidity">
                                <n-input-number v-model:value="params.smsValidity" :min="0" :precision="0" :show-button="false" class="w-240">
                                    <template #suffix>{{ $t('Second') }}</template>
                                </n-input-number>
                            </n-form-item-gi>
                            <n-form-item-gi :label="$t('Number_of_SMS_messages_sent_per_IP_per_day')" :required="true" path="numberSmsPerIp">
                                <n-input-number
                                    v-model:value="params.numberSmsPerIp"
                                    :min="0"
                                    :precision="0"
                                    :show-button="false"
                                    class="w-240"></n-input-number>
                            </n-form-item-gi>
                        </n-grid>

                        <div class="flex items-center">
                            <n-form-item :required="true" path="windowMinutes">
                                <n-input-number
                                    v-model:value="params.windowMinutes"
                                    :min="0"
                                    :precision="0"
                                    :show-button="false"
                                    class="w-100"></n-input-number>
                            </n-form-item>
                            <span class="px-8">{{ $t('In_minutes_send_at_most') }}</span>
                            <n-form-item :required="true" path="windowMaxNum">
                                <n-input-number v-model:value="params.windowMaxNum" :min="0" :precision="0" :show-button="false"></n-input-number>
                            </n-form-item>
                            <span class="pl-8">{{ $t('SMS') }}</span>
                        </div>
                        <n-space justify="center">
                            <n-button type="success" @click="submit" :loading="loading" v-auth="'codeConfig'">
                                <template #icon>
                                    <TheIcon icon="ant-design:check-circle-outlined" />
                                </template>
                                {{ $t('save') }}
                            </n-button>
                        </n-space>
                    </CustomForm>
                </n-space>
            </n-gi>
            <n-gi :span="2" class="flex justify-center">
                <div class="h-100% w-5 bg-gray-100"></div>
            </n-gi>
            <n-gi :span="11">
                <notSendPhoneCode />
            </n-gi>
        </n-grid>
    </n-card>
</template>
