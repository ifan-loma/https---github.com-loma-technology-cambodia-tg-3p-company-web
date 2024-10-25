<script lang="ts" setup>
    import type { DataTableInst, PaginationProps } from 'naive-ui';

    interface Props {
        pagination?: PaginationProps;
        fixedWidth?: boolean;
        remote?: boolean;
        loading?: boolean;
    }

    const props = withDefaults(defineProps<Props>(), {
        remote: true,
        fixedWidth: true,
    });

    const attrs = useAttrs();

    const { columns } = attrs;

    const tableRef = ref<DataTableInst>();

    (columns as []).forEach((item: any) => !item.render && (item.render = (row: any) => row[item.key] ?? '-'));

    const scrollX = computed(() => (columns as []).reduce((acc, item: any) => acc + Number(item.width || 150), 0));

    const downloadCsv = (name: string) => {
        tableRef.value?.downloadCsv({ fileName: name });
    };

    watch(
        () => props.loading,
        n => {
            if (!n) {
                nextTick(() => {
                    tableRef.value?.scrollTo({
                        top: 0,
                    });
                });
            }
        },
    );

    defineExpose({
        downloadCsv,
    });
</script>

<template>
    <n-data-table
        ref="tableRef"
        class="flex-1"
        size="small"
        :single-line="false"
        striped
        flex-height
        :loading="loading"
        v-bind="$attrs"
        :scroll-x="fixedWidth ? scrollX : undefined"
        :remote="remote"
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
