<script setup lang="ts">
    import { getCmsLink } from '@/api';
    import { useLoading } from '@/hooks';
    import { useLangStore } from '@/store';
    const langStore = useLangStore();
    const { loading, setLoading } = useLoading();
    const src = ref('');
    const error = ref('');
    const _getCmsLink = async () => {
        setLoading(true);
        try {
            const { message } = await getCmsLink();
            src.value = message ? `${message}&language=${langStore.language}` : '';
            setLoading(false);
        } catch (e) {
            setLoading(false);
            console.log('err', e);
            error.value = e as string;
        }
    };

    onMounted(() => {
        _getCmsLink();
    });
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-spin class="wh-full f-c-c" v-if="loading" />
        <iframe :src="src" class="absolute inset-0 w-full h-full border-none" title="CMS" v-else></iframe>
        <n-empty :description="error" v-if="error" class="wh-full f-c-c"></n-empty>
    </CommonPage>
</template>
