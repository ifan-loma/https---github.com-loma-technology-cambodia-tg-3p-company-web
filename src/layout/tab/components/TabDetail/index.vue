<script setup lang="ts">
    import { useTabStore } from '@/store';
    import { useThemeVars } from 'naive-ui';
    import ChromeTab from '../ChromeTab/index.vue';
    import { ContextMenu } from './components';

    defineOptions({ name: 'TabDetail' });
    const themeVars = useThemeVars();
    interface Emits {
        (e: 'scroll', clientX: number): void;
    }

    const emit = defineEmits<Emits>();

    const tab = useTabStore();

    const tabRef = ref<HTMLElement>();
    async function getActiveTabClientX() {
        await nextTick();
        if (tabRef.value && tabRef.value.children.length && tabRef.value.children[tab.activeTabIndex]) {
            const activeTabElement = tabRef.value.children[tab.activeTabIndex];
            const { x, width } = activeTabElement.getBoundingClientRect();
            const clientX = x + width / 2;
            setTimeout(() => {
                emit('scroll', clientX);
            }, 50);
        }
    }

    interface DropdownConfig {
        visible: boolean;
        affix: boolean;
        x: number;
        y: number;
        currentPath: string;
    }

    const dropdown: DropdownConfig = reactive({
        visible: false,
        affix: false,
        x: 0,
        y: 0,
        currentPath: '',
    });

    function setDropdown(config: Partial<DropdownConfig>) {
        Object.assign(dropdown, config);
    }

    let isClickContextMenu = false;

    function handleDropdownVisible(visible: boolean) {
        if (!isClickContextMenu) {
            setDropdown({ visible });
        }
    }

    async function handleContextMenu(e: MouseEvent, currentPath: string, affix?: boolean) {
        e.preventDefault();

        const { clientX, clientY } = e;

        isClickContextMenu = true;

        const DURATION = dropdown.visible ? 150 : 0;

        setDropdown({ visible: false });

        setTimeout(() => {
            setDropdown({
                visible: true,
                x: clientX,
                y: clientY,
                currentPath,
                affix,
            });
            isClickContextMenu = false;
        }, DURATION);
    }

    watch(
        () => tab.activeTabIndex,
        () => {
            getActiveTabClientX();
        },
        {
            immediate: true,
        },
    );
</script>
<template>
    <div ref="tabRef" class="h-full" :class="['flex items-end']">
        <ChromeTab
            v-for="(item, index) in tab.tabs"
            :key="item.fullPath"
            :is-active="tab.activeTab === item.fullPath"
            :class="[{ '!mr-0': index === tab.tabs.length - 1 }]"
            @click="tab.handleClickTab(item.fullPath)"
            @close="tab.removeTab(item.fullPath)"
            :closable="tab.tabs.length !== 1 && item.name !== 'home'"
            @contextmenu="handleContextMenu($event, item.fullPath)">
            <div class="flex items-center" :style="{ color: tab.activeTab === item.fullPath ? themeVars.primaryColor : '' }">
                <TheIcon :icon="`ant-design:${(item.meta.icon as string)}`" class="inline-block align-text-bottom mr-4px text-16px" />
                {{ $t(item.meta.title as string) }}
            </div>
        </ChromeTab>
    </div>
    <context-menu
        :visible="dropdown.visible"
        :current-path="dropdown.currentPath"
        :affix="dropdown.affix"
        :x="dropdown.x"
        :y="dropdown.y"
        @update:visible="handleDropdownVisible" />
</template>

<style scoped lang="scss">
    :deep(.admin-tab__chrome-tab--active) {
        color: var(--n-item-text-color-active) !important;
    }
</style>
