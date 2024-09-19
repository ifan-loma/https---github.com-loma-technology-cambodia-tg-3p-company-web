<script setup lang="ts">
    import { useThemeStore } from '@/store';
    import SettingBar from '../setting/index.vue';

    const themeStore = useThemeStore();
    const clearCache = () => {
        localStorage.clear();
        window.location.reload();
    };
</script>

<template>
    <n-icon class="ml-20 cursor-pointer" size="20" @click="themeStore.toggleCollapsedSetting()">
        <TheIcon icon="ant-design:setting-outlined" :size="20" />
    </n-icon>
    <n-drawer
        width="400"
        :auto-focus="false"
        v-model:show="themeStore.settingSlider.collapsed"
        placement="right"
        display-directive="show"
        @mask-click="themeStore.setCollapsedSetting(false)">
        <n-drawer-content closable>
            <template #header>{{ $t('System_Configs') }}</template>
            <SettingBar />
            <template #footer>
                <div class="flex justify-center w-100%">
                    <n-tooltip>
                        <template #trigger>
                            <n-button type="primary" @click="clearCache">
                                <template #icon>
                                    <TheIcon icon="ant-design:clear-outlined" />
                                </template>
                                {{ $t('清空缓存') }}
                            </n-button>
                        </template>
                        {{ $t('清空缓存并返回登录页') }}
                    </n-tooltip>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
</template>
