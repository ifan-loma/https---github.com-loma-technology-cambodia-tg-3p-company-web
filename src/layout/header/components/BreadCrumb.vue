<script setup lang="ts">
    const router = useRouter();
    const route = useRoute();

    function handleBreadClick(path: string) {
        if (path === route.path) return;
        router.push(path);
    }
</script>

<template>
    <n-breadcrumb>
        <n-breadcrumb-item v-for="item in route.matched.filter(item => !!item.meta?.title)" :key="item.path" @click="handleBreadClick(item.path)">
            <TheIcon :icon="`ant-design:${(item.meta.icon as string)}`" class="inline-block align-text-bottom mr-4px text-16px" />
            <span>{{ $t(item.meta.title as string) }}</span>
        </n-breadcrumb-item>
    </n-breadcrumb>
</template>
