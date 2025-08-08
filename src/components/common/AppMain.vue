<script setup lang="ts">
const route = useRoute()
const title = route.name as string
</script>

<template>
  <n-card
    :title="$t(`${String(title)}`, title)"
    segmented
    header-class="headerStyle"
    content-class="contentStyle"
    size="small"
  >
    <template #header-extra>
      <slot name="header-extra" />
    </template>
    <slot />
    <template #footer>
      <slot name="footer" />
    </template>
    <template #action>
      <slot name="action" />
    </template>
  </n-card>
</template>

<style scoped lang="scss">
:deep(.headerStyle) {
  padding: 4px 15px;
  font-size: 20px;
}
:deep(.n-card-header__main){
  font-size: 16px;
  font-weight: 700;
}

:deep(.contentStyle) {
  padding: 10px 15px 10px!important;
}
</style>
