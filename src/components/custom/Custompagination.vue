<script lang="ts" setup>
import type { PaginationProps } from 'naive-ui/es/pagination/src/Pagination'

interface Props {
  pagination: PaginationProps
}

const props = withDefaults(defineProps<Props>(), {})
</script>

<template>
  <n-pagination class="flex justify-end" v-bind="props.pagination">
    <template #prefix="{ itemCount }">
      <span class="mr-10">
        <slot name="total" />
      </span>
      <n-tag :bordered="false" class="bg-#fafafc" dark:bg-hex-121212>
        {{ $t('total') }} {{ itemCount }} {{ $t('items') }}
      </n-tag>
    </template>
  </n-pagination>
</template>
