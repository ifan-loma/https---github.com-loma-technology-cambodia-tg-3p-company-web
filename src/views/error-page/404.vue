<script setup lang="ts">
    import { usePermissionStore } from '@/store';

    const { replace } = useRouter();

    const permissionStore = usePermissionStore();

    const path = computed(() => permissionStore.menus[0].path);
</script>

<template>
    <AppPage>
        <n-result m-auto status="404" :description="$t('page_not_exist')">
            <template #icon>
                <img alt="404" src="@/assets/images/404.webp" width="500" />
            </template>
            <template #footer>
                <n-button @click="replace(path)">{{ $t('return_to_homepage') }}</n-button>
            </template>
        </n-result>
    </AppPage>
</template>
