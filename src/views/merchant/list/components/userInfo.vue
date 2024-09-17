<script lang="tsx" setup>
    import { useClipboard, useCustomModal } from '@/hooks';
    import html2canvas from 'html2canvas';

    interface Props {
        show: boolean;
        addInfoRes: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const emit = defineEmits<Emits>();

    const { copy } = useClipboard();

    const { t } = useI18n();

    const props = withDefaults(defineProps<Props>(), {
        show: false,
    });

    const { showModal } = useCustomModal(props, emit);

    const captureDiv = ref(null);

    const downloadImage = async () => {
        if (!captureDiv.value) return;

        const canvas = await html2canvas(captureDiv.value, {
            useCORS: true,
            width: 700,
        });
        const imgData = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = imgData;
        link.download = 'merchant.png';
        link.click();
    };

    const copyContent = () => {
        const content = `${t('merchant_name')}: ${props.addInfoRes?.merchantName ?? '-'}    ${t('merchant_code_')}: ${
            props.addInfoRes?.merchantCode
        }\n${t('merchant_initial')}: ${props.addInfoRes?.merchantAccount ?? '-'}    ${t('password')}: ${
            props.addInfoRes?.password ?? '**********'
        }\n${t('currency_type_')}: ${props.addInfoRes?.currency ?? '-'}    ${t('merchant_backend')}: ${
            props.addInfoRes?.merchantBackendDomain ?? '-'
        }`;
        copy(content, captureDiv.value as any);
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-700" :title="$t('merchant_information')" :hidenfooter="true">
        <n-result status="info">
            <template #footer>
                <div class="p-10 b-b-s text-left rounded-8" ref="captureDiv">
                    <n-row>
                        <n-col :span="12">
                            <div>{{ $t('merchant_name') }}:&nbsp;{{ props.addInfoRes.merchantName ?? '-' }}</div>
                            <div>{{ $t('merchant_initial') }}:&nbsp;{{ props.addInfoRes.merchantAccount ?? '-' }}</div>
                            <div>{{ $t('currency_type_') }}:&nbsp;{{ props.addInfoRes.currency ?? '-' }}</div>
                        </n-col>
                        <n-col :span="12">
                            <div>{{ $t('merchant_code_') }}:&nbsp;{{ props.addInfoRes.merchantCode ?? '-' }}</div>
                            <div>{{ $t('password') }}:&nbsp;{{ props.addInfoRes.password ?? '**********' }}</div>
                            <div>{{ $t('merchant_backend') }}:&nbsp;{{ props.addInfoRes.merchantBackendDomain ?? '-' }}</div>
                        </n-col>
                    </n-row>
                </div>
                <div class="mt-24">
                    <n-space justify="center">
                        <n-button @click="copyContent" type="success">
                            <template #icon>
                                <TheIcon icon="ant-design:copy-filled" />
                            </template>
                            {{ $t('one-click_copy') }}
                        </n-button>
                        <n-button @click="downloadImage" type="info">
                            <template #icon>
                                <TheIcon icon="ant-design:save-filled" />
                            </template>
                            {{ $t('save_image') }}
                        </n-button>
                        <n-button @click="showModal = false" type="warning">
                            <template #icon>
                                <TheIcon icon="ant-design:close-circle-outlined" />
                            </template>
                            {{ $t('confirm_') }}
                        </n-button>
                    </n-space>
                </div>
            </template>
        </n-result>
    </CustomModal>
</template>
