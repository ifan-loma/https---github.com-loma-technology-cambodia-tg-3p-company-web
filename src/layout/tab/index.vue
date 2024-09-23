<template>
    <div class="global-tab flex-y-center w-full pl-16px h-34">
        <div ref="bsWrapper" class="flex-1 overflow-hidden h-full">
            <better-scroll ref="bsScroll" :options="{ scrollX: true, scrollY: false, click: canClick }">
                <tab-detail @scroll="handleScroll" />
            </better-scroll>
        </div>
        <reload-button />
    </div>
</template>

<script setup lang="ts">
    import { useDeviceInfo } from '@/hooks';
    import { useTabStore } from '@/store';
    import { useElementBounding } from '@vueuse/core';
    import { ref, watch } from 'vue';
    import { useRoute } from 'vue-router';
    import { ReloadButton, TabDetail } from './components';

    const route = useRoute();
    const router = useRouter();
    const tab = useTabStore();
    const deviceInfo = useDeviceInfo();

    const bsWrapper = ref<HTMLElement>();
    const { width: bsWrapperWidth, left: bsWrapperLeft } = useElementBounding(bsWrapper);

    const bsScroll = ref<BetterScroll>();

    const canClick = Boolean(deviceInfo.device.type);

    function handleScroll(clientX: number) {
        const currentX = clientX - bsWrapperLeft.value;
        const deltaX = currentX - bsWrapperWidth.value / 2;
        if (bsScroll.value) {
            const { maxScrollX, x: leftX } = bsScroll.value.instance;
            const rightX = maxScrollX - leftX;
            const update = deltaX > 0 ? Math.max(-deltaX, rightX) : Math.min(-deltaX, -leftX);
            bsScroll.value?.instance.scrollBy(update, 0, 300);
        }
    }

    function init() {
        tab.initHomeTab('home', router);
        tab.iniTabStore(route);
    }

    watch(
        () => route.fullPath,
        () => {
            const { meta } = route;
            if (!meta.isHiddenTab) {
                tab.addTab(route);
                tab.setActiveTab(route.fullPath);
            }
        },
    );

    // 初始化
    init();
</script>

<style scoped lang="scss">
    .global-tab {
        box-shadow: 0 1px 2px rgb(0 21 41 / 8%);
    }
</style>
