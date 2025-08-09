<script lang="ts" setup>
import type { DataTableInst, PaginationProps } from 'naive-ui'

interface Props {
  pagination?: PaginationProps
  fixedWidth?: boolean
  remote?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  remote: true,
  fixedWidth: true,
})

const attrs = useAttrs()

const { columns } = attrs

const tableRef = ref<DataTableInst>();

(columns as []).forEach((item: any) => !item.render && (item.render = (row: any) => row[item.key] ?? '-'))

const scrollX = computed(() => (columns as []).reduce((acc, item: any) => acc + Number(item.width ? item.width : item.maxWidth || 150), 0))

function downloadCsv(name: string) {
  tableRef.value?.downloadCsv({ fileName: name })
}

watch(
  () => props.loading,
  (n) => {
    if (!n) {
      nextTick(() => {
        tableRef.value?.scrollTo({
          top: 0,
        })
      })
    }
  },
)

defineExpose({
  downloadCsv,
})
</script>

<template>
  <n-data-table
    ref="tableRef"
    size="small"
    :single-line="false"
    striped
    v-bind="$attrs"
    :loading="loading"
    :scroll-x="fixedWidth ? scrollX : undefined"
    :remote="remote"
    :columns="(columns as [])"
  >
    <template #empty>
      <slot />
    </template>
  </n-data-table>
</template>
