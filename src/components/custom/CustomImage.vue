<script lang="ts" setup>
    interface Props {
        src?: string;
        width?: string;
        height?: string;
    }

    withDefaults(defineProps<Props>(), {
        width: '80',
        height: '80',
    });
</script>

<template>
    <NImage v-bind="$attrs" :width="Number(width)" :height="Number(height)" :src="src">
        <template #placeholder>
            <n-skeleton circle :width="Number(width)" :height="Number(height)" />
        </template>
    </NImage>
</template>

<style lang="scss" scoped></style>
