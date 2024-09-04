<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-02-26 10:15:10
 * @LastEditors: Disha
 * @LastEditTime: 2024-06-26 15:51:01
 * @FilePath: \kk-merchant-web-vue\src\components\custom\Custompagination.vue
-->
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
            <n-tag :bordered="false" class="bg-#fafafc" dark:bg-hex-121212>{{ $t('total') }} {{ itemCount }} {{ $t('items') }}</n-tag>
        </template>
    </n-pagination>
</template>

<style lang="scss" scoped></style>
