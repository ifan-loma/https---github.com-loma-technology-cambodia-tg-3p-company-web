<script lang="ts" setup>
    type Type = 'default' | 'tertiary' | 'primary' | 'info' | 'success' | 'warning' | 'error';

    defineOptions({
        name: 'iconButton',
        inheritAttrs: false,
    });

    interface Props {
        text: string;
        icon: string;
        auth?: string;
        type?: Type;
        disabled?: boolean;
        onClick?: Function;
        loading?: boolean;
    }

    defineProps<Props>();
</script>

<template>
    <n-tooltip trigger="hover" placement="bottom">
        <template #trigger>
            <n-button
                class="f-c-c overflow-hidden"
                v-auth="auth"
                :type="type"
                :disabled="disabled"
                :loading="loading"
                @click="onClick as Function"
                v-bind="$attrs"
                secondary
                circle
                size="small">
                <TheIcon v-show="!loading" :icon="icon" :size="20"></TheIcon>
            </n-button>
        </template>
        {{ text }}
    </n-tooltip>
</template>

<style lang="scss" scoped>
    :deep(.n-button__icon) {
        width: 100%;
        height: 100%;
        margin: 0;
    }
</style>
