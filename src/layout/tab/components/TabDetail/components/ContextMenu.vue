<template>
    <n-dropdown :show="dropdownVisible" :options="options" placement="bottom-start" :x="x" :y="y" @clickoutside="hide" @select="handleDropdown" />
</template>

<script setup lang="ts">
    import { useAppStore, useTabStore } from '@/store';
    import { renderIcon } from '@/utils';
    import type { DropdownOption } from 'naive-ui';
    import { computed } from 'vue';

    defineOptions({ name: 'ContextMenu' });

    interface Props {
        /** 右键菜单可见性 */
        visible?: boolean;
        /** 当前路由路径 */
        currentPath?: string;
        /** 是否固定在tab卡不可关闭  */
        affix?: boolean;
        /** 鼠标x坐标 */
        x: number;
        /** 鼠标y坐标 */
        y: number;
    }

    const props = withDefaults(defineProps<Props>(), {
        visible: false,
        currentPath: '',
    });

    interface Emits {
        (e: 'update:visible', visible: boolean): void;
    }

    const emit = defineEmits<Emits>();

    const app = useAppStore();

    const tab = useTabStore();

    const { t } = useI18n();

    const dropdownVisible = computed({
        get() {
            return props.visible;
        },
        set(visible: boolean) {
            emit('update:visible', visible);
        },
    });

    function hide() {
        dropdownVisible.value = false;
    }

    type DropdownKey = 'reload-current' | 'close-current' | 'close-other' | 'close-left' | 'close-right' | 'close-all';
    type Option = DropdownOption & {
        key: DropdownKey;
    };

    const options = computed<Option[]>(() => [
        {
            label: t('reload'),
            key: 'reload-current',
            disabled: props.currentPath !== tab.activeTab,
            icon: renderIcon('ant-design:reload-outlined', { size: 18 }),
        },
        {
            label: t('close'),
            key: 'close-current',
            disabled: props.currentPath === tab.homeTab.fullPath || Boolean(props.affix),
            icon: renderIcon('ant-design:close-circle-outlined', { size: 18 }),
        },
        {
            label: t('close_others'),
            key: 'close-other',
            disabled: !(tab.tabs.length > 1),
            icon: renderIcon('ant-design:vertical-align-top-outlined', { size: 18 }),
        },
        {
            label: t('close_left'),
            key: 'close-left',
            disabled: !(tab.tabs.length > 1),
            icon: renderIcon('ant-design:swap-left-outlined', { size: 18 }),
        },
        {
            label: t('close_right'),
            key: 'close-right',
            disabled: !(tab.tabs.length > 1),
            icon: renderIcon('ant-design:swap-right-outlined', { size: 18 }),
        },
        {
            label: t('close_all'),
            key: 'close-all',
            disabled: !(tab.tabs.length > 1),
            icon: renderIcon('ant-design:swap-outlined', { size: 18 }),
        },
    ]);

    const actionMap = new Map<DropdownKey, () => void>([
        [
            'reload-current',
            () => {
                app.reloadPage();
            },
        ],
        [
            'close-current',
            () => {
                tab.removeTab(props.currentPath);
            },
        ],
        [
            'close-other',
            () => {
                tab.clearTab([props.currentPath]);
            },
        ],
        [
            'close-left',
            () => {
                tab.clearLeftTab(props.currentPath);
            },
        ],
        [
            'close-right',
            () => {
                tab.clearRightTab(props.currentPath);
            },
        ],
        [
            'close-all',
            () => {
                tab.clearAllTab();
            },
        ],
    ]);

    function handleDropdown(optionKey: string) {
        const key = optionKey as DropdownKey;
        const actionFunc = actionMap.get(key);
        if (actionFunc) {
            actionFunc();
        }
        hide();
    }
</script>

<style scoped></style>
