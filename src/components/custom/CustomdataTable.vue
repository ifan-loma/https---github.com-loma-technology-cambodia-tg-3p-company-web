<!--
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-04-05 18:42:27
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\components\custom\CustomdataTable.vue
-->
<script lang="ts" setup>
    import type { PaginationProps } from 'naive-ui';

    interface Props {
        pagination?: PaginationProps;
        fixedWidth?: boolean;
        remote?: boolean;
        align?: string;
    }

    const props = withDefaults(defineProps<Props>(), {
        remote: true,
    });

    const attrs = useAttrs();

    const { columns } = attrs;

    (columns as []).forEach((item: any) => !item.render && (item.render = (row: any) => row[item.key] ?? '-'));

    const scrollX = computed(() => (columns as []).reduce((acc, item: any) => acc + Number(item.width || 150), 0));
</script>

<template>
    <n-data-table
        class="flex-1"
        size="small"
        :single-line="false"
        striped
        flex-height
        v-bind="$attrs"
        :scroll-x="fixedWidth ? scrollX : undefined"
        :columns="(columns  as [])">
        <template #empty>
            <slot></slot>
        </template>
    </n-data-table>
    <Custompagination v-if="props.pagination" :pagination="props.pagination">
        <template #total>
            <slot name="total"></slot>
        </template>
    </Custompagination>
</template>

<style lang="scss" scoped></style>
