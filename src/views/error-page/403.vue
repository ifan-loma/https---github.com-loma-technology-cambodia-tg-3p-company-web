<script setup lang="ts">
    import { usePermissionStore } from '@/store';

    const { replace } = useRouter();

    const permissionStore = usePermissionStore();

    const path = computed(() => permissionStore.menus[0].path);
</script>

<template>
    <AppPage>
        <n-result m-auto status="403" :description="$t('Sorry_you_don_t_have_permission_to_access_this_page')">
            <template #icon>
                <img alt="403" src="@/assets/svg/403.svg" width="400" class="mb-60" />
            </template>
            <template #footer>
                <n-button @click="replace(path)">{{ $t('return_to_homepage') }}</n-button>
            </template>
        </n-result>
    </AppPage>
</template>
