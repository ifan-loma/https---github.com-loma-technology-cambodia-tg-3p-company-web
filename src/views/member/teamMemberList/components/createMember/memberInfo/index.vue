<script lang="tsx" setup>
    import { useClipboard, useCustomModal } from '@/hooks';
    import html2canvas from 'html2canvas';

    interface Props {
        show: boolean;
        infoRes: any;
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
            width: 350,
        });
        const imgData = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = imgData;
        link.download = 'userinfo.png';
        link.click();
    };

    const copyContent = () => {
        const content = `
            ${t('用户账号')}: ${props.infoRes?.memberAccount ?? '-'}\n  
            ${t('用户密码')}: ${props.infoRes?.password ?? '-'}
        `;
        copy(content, captureDiv.value as any);
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-350" :title="$t('用户信息')" :hidenfooter="true">
        <n-result status="info">
            <template #footer>
                <div class="p-10 b-b-s text-left rounded-8" ref="captureDiv">
                    <div class="mb-4 flex justify-between">
                        <span>{{ $t('用户账号') }}</span>
                        <span>{{ props.infoRes.memberAccount ?? '-' }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span>{{ $t('用户密码') }}</span>
                        <span>{{ props.infoRes.password ?? '-' }}</span>
                    </div>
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
                    </n-space>
                </div>
            </template>
        </n-result>
    </CustomModal>
</template>
