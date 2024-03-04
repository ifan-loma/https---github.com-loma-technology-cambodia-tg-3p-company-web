<script lang="ts" setup>
    interface Props {
        label: string;
    }

    const props = defineProps<Props>();
</script>

<template>
    <div class="h-300">
        <h1 class="text-20 mb-10">{{ props.label }}</h1>
        <n-card class="flex-1 p-5 max-w-1360">text</n-card>
    </div>
</template>

<style lang="scss" scoped></style>
