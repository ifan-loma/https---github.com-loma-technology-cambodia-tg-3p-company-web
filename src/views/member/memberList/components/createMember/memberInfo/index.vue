<script lang="tsx" setup>
    import { useClipboard, useCustomModal } from '@/hooks';
import { useThemeStore } from '@/store';
import html2canvas from 'html2canvas';
const themeStore = useThemeStore();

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
            backgroundColor: themeStore.darkMode?'#000':"#ffffff",
        });
        const imgData = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = imgData;
        link.download = 'userinfo.png';
        link.click();
    };

    const copyContent = () => {
        const content = `
            ${t('user_account')}: ${props.infoRes?.memberAccount ?? '-'}\n  
            ${t('user_password')}: ${props.infoRes?.password ?? '-'}
        `;
        copy(content, captureDiv.value as any);
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-350" :title="$t('user_information')" :hidenfooter="true">
        <n-result status="info">
            <template #footer>
                <div class="p-10 b-b-s text-left rounded-8" ref="captureDiv">
                    <div class="mb-4 flex justify-between">
                        <span>{{ $t('user_account') }}</span>
                        <span>{{ props.infoRes.memberAccount ?? '-' }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span>{{ $t('user_password') }}</span>
                        <span>{{ props.infoRes.password ?? '-' }}</span>
                    </div>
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
                    </n-space>
                </div>
            </template>
        </n-result>
    </CustomModal>
</template>
