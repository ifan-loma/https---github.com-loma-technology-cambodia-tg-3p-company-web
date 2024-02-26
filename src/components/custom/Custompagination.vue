<script lang="ts" setup>
    import type { PaginationProps } from 'naive-ui/es/pagination/src/Pagination';

    interface Props {
        pagination: PaginationProps;
    }

    const props = withDefaults(defineProps<Props>(), {});
</script>

<template>
    <n-pagination class="mt-10 flex justify-end" v-bind="props.pagination">
        <template #prefix="{ itemCount }">
            <span class="mr-10">
                <slot name="total"></slot>
            </span>
            <n-tag :bordered="false" class="bg-#fafafc">{{ $t('共') }} {{ itemCount }} {{ $t('条') }}</n-tag>
        </template>
    </n-pagination>
</template>

<style lang="scss" scoped></style>
