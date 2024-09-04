<template>
    <div
        class="w-64px h-100% h-full f-c-c cursor-pointer hover:bg-light-900 transition-all"
        :tooltip-content="$t('reload')"
        placement="bottom-end"
        @click="handleRefresh">
        <TheIcon icon="ant-design:reload-outlined" :size="20" :class="{ 'animate-spin': loading }" />
    </div>
</template>

<script setup lang="ts">
    import { useAppStore } from '@/store';
    import { useLoading } from '@/hooks';

    defineOptions({ name: 'ReloadButton' });

    const app = useAppStore();
    const { loading, setLoading } = useLoading();

    function handleRefresh() {
        setLoading(true);
        app.reloadPage();
        setTimeout(() => {
            setLoading(false);
        }, 1000);
    }
</script>

<style scoped></style>
