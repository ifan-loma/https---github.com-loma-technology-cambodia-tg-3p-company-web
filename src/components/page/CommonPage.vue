<script setup lang="ts">
    interface Props {
        showHeader?: boolean;
        title?: string;
    }
    withDefaults(defineProps<Props>(), {
        showHeader: false,
        title: undefined,
    });

    const route = useRoute();
</script>

<template>
    <AppPage>
        <header v-if="showHeader" class="px-15 mb-15 min-h-45 flex justify-between items-center">
            <slot v-if="$slots.header" name="header" />
            <template v-else>
                <h2 class="text-22 font-normal">
                    {{ title || route.meta?.title }}
                </h2>
                <slot name="action" />
            </template>
        </header>
        <n-card class="rounded-10 flex-1 shadow-xl border-none">
            <slot />
        </n-card>
    </AppPage>
</template>

<style lang="scss" scoped>
    :deep(.n-card__content) {
        display: flex;
        flex-direction: column;
        padding: 15px !important;
    }
</style>
