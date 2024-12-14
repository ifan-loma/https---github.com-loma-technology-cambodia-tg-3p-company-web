<script setup lang="ts">
    import { usePermissionStore } from '@/store';

    const { replace } = useRouter();

    const permissionStore = usePermissionStore();

    const path = computed(() => permissionStore.menus[0].path);
</script>

<template>
    <AppPage>
        <n-result m-auto status="500" :description="$t('Sorry_there_was_a_server_error')">
            <template #icon>
                <img alt="500" src="@/assets/svg/500.svg" width="400" class="mb-60" />
            </template>
            <template #footer>
                <n-button @click="replace(path)">{{ $t('return_to_homepage') }}</n-button>
            </template>
        </n-result>
    </AppPage>
</template>
