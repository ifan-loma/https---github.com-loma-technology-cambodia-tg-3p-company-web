<script lang="tsx" setup>
    import { useClipboard, useCustomModal } from '@/hooks';
    import { useThemeStore } from '@/store';
    import html2canvas from 'html2canvas';
    const themeStore = useThemeStore();

    interface Props {
        show: boolean;
        list: any;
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
            backgroundColor: themeStore.darkMode ? '#000' : '#ffffff',
            useCORS: true,
        });
        const imgData = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = imgData;
        link.download = 'agentInfo.png';
        link.click();
    };

    const copyContent = () => {
        const content = `${t('merchant_code_')}:${props.list.merchantCode} ${t('agent_account')}:${props.list.agentAccName}\n${t('password')}: ${
            props.list.password
        } ${t('Proxy_Tier')}: ${props.list.proxyTiers}\n${t('login_address')}: ${props.list.backendLink}`;
        copy(content, captureDiv.value as any);
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-550" :title="$t('agent_login')" :hidenfooter="true">
        <n-result status="success">
            <template #footer>
                <div class="p-10 b-b-s text-left rounded-8" ref="captureDiv">
                    <div class="mb-8 flex justify-between">
                        <div class="flex-1">{{ $t('merchant_code_') }}&nbsp;:&nbsp;{{ props.list.merchantCode ?? '**********' }}</div>
                        <div class="flex-1">{{ $t('agent_account') }}&nbsp;:&nbsp;{{ props.list.agentAccName ?? '**********' }}</div>
                    </div>
                    <div class="mb-8 flex justify-between">
                        <div class="flex-1">{{ $t('password') }}&nbsp;:&nbsp;{{ props.list.password ?? '**********' }}</div>
                        <div class="flex-1">{{ $t('Proxy_Tier') }}&nbsp;:&nbsp;{{ props.list.proxyTiers ?? '**********' }}</div>
                    </div>
                    <div>{{ $t('login_address') }}&nbsp;:&nbsp;{{ props.list.backendLink ?? '**********' }}</div>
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
