<script lang="tsx" setup>
    import html2canvas from 'html2canvas';
    import { useCustomModal, useClipboard } from '@/hooks';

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
        const content = `${t('商户名称')}: ${props.addInfoRes?.merchantName ?? '-'}    ${t('商户编码')}: ${props.addInfoRes?.merchantCode}\n${t(
            '商户初始账号',
        )}: ${props.addInfoRes?.merchantAccount ?? '-'}    ${t('密码')}: ${props.addInfoRes?.password ?? '**********'}\n${t('货币种类')}: ${
            props.addInfoRes?.currency ?? '-'
        }    ${t('商户后台链接')}: ${props.addInfoRes?.adminLink ?? '-'}`;
        copy(content, captureDiv.value as any);
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-700" :title="$t('商户信息')" :hidenfooter="true">
        <n-result status="info">
            <template #footer>
                <div class="p-10 b-b-s text-left rounded-8" ref="captureDiv">
                    <n-row>
                        <n-col :span="12">
                            <div>{{ $t('商户名称') }}:&nbsp;{{ props.addInfoRes.merchantName ?? '-' }}</div>
                            <div>{{ $t('商户初始账号') }}:&nbsp;{{ props.addInfoRes.merchantAccount ?? '-' }}</div>
                            <div>{{ $t('货币种类') }}:&nbsp;{{ props.addInfoRes.currency ?? '-' }}</div>
                        </n-col>
                        <n-col :span="12">
                            <div>{{ $t('商户编码') }}:&nbsp;{{ props.addInfoRes.merchantCode ?? '-' }}</div>
                            <div>{{ $t('密码') }}:&nbsp;{{ props.addInfoRes.password ?? '**********' }}</div>
                            <div>{{ $t('商户后台链接') }}:&nbsp;{{ props.addInfoRes.adminLink ?? '-' }}</div>
                        </n-col>
                    </n-row>
                </div>
                <div class="mt-24">
                    <n-space justify="center">
                        <n-button @click="copyContent" type="success">
                            <template #icon>
                                <TheIcon icon="ant-design:copy-filled" />
                            </template>
                            {{ $t('一键复制') }}
                        </n-button>
                        <n-button @click="downloadImage" type="info">
                            <template #icon>
                                <TheIcon icon="ant-design:save-filled" />
                            </template>
                            {{ $t('保存图片') }}
                        </n-button>
                        <n-button @click="showModal = false" type="warning">
                            <template #icon>
                                <TheIcon icon="ant-design:close-circle-outlined" />
                            </template>
                            {{ $t('确定') }}
                        </n-button>
                    </n-space>
                </div>
            </template>
        </n-result>
    </CustomModal>
</template>

<style lang="scss" scoped></style>
