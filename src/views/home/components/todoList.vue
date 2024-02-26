<script lang="ts" setup>
    const handleShowMore = () => {
        console.log('show more');
    };
</script>

<template>
    <div>
        <n-card class="rounded-10 mt-20">
            <n-space justify="space-between">
                <div class="flex items-center h-100%">
                    <span class="text-16 font-bold">{{ $t('待办事项') }}</span>
                    <span class="ml-10"></span>
                </div>
            </n-space>
        </n-card>
        <n-grid class="mt-10" :x-gap="16" :y-gap="16" :item-responsive="true">
            <n-grid-item span="0:24 640:24 1024:8">
                <n-card
                    :title="$t('充值单')"
                    :bordered="false"
                    :segmented="{
                        content: true,
                        footer: 'soft',
                    }"
                    hoverable>
                    <template #header>
                        <n-space justify="space-between">
                            <n-badge class="text-15" value="40" />
                            <span class="text-15">{{ $t('充值单') }}</span>
                            <n-button @click="handleShowMore">{{ $t('更多') }}</n-button>
                        </n-space>
                    </template>
                    Card Content
                </n-card>
            </n-grid-item>
            <n-grid-item span="0:24 640:24 1024:8">
                <n-card
                    :title="$t('风控审核')"
                    :bordered="false"
                    :segmented="{
                        content: true,
                        footer: 'soft',
                    }"
                    hoverable>
                    <template #header>
                        <n-space justify="space-between">
                            <n-badge class="text-15" value="40" />
                            <span class="text-15">{{ $t('财务出款') }}</span>
                            <n-button @click="handleShowMore">{{ $t('更多') }}</n-button>
                        </n-space>
                    </template>
                    Card Content
                </n-card>
            </n-grid-item>
            <n-grid-item span="0:24 640:24 1024:8">
                <n-card
                    :title="$t('财务出款')"
                    :bordered="false"
                    :segmented="{
                        content: true,
                        footer: 'soft',
                    }"
                    hoverable>
                    <template #header>
                        <n-space justify="space-between">
                            <n-badge class="text-15" value="40" />
                            <span class="text-15">{{ $t('数据走势') }}</span>
                            <n-button @click="handleShowMore">{{ $t('更多') }}</n-button>
                        </n-space>
                    </template>
                    Card Content
                </n-card>
            </n-grid-item>
        </n-grid>
    </div>
</template>

<style lang="scss" scoped></style>
