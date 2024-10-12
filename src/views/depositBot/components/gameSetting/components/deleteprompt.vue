<script lang="ts" setup>
    // import { platformConfigdeleteById } from '@/api';

    import { useLoading } from '@/hooks';

    interface Props {
        langItemdetail: Partial<Request_API.langConfigResult>;
        show: boolean;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getList'): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { loading, startLoading, endLoading } = useLoading();

    const show = computed({
        get() {
            return props.show;
        },
        set(val: boolean) {
            emit('update:show', val);
        },
    });

    const _platformConfigdeleteById = async () => {
        startLoading();
        const params = { id: props.langItemdetail.id };
        try {
            await platformConfigdeleteById({ params });
            window.$notification?.success({ title: t('删除成功'), duration: 1000 });
            endLoading();
            show.value = false;
            emit('getList');
        } catch (error) {
            endLoading();
        }
    };

    const handleConfirm = () => {
        _platformConfigdeleteById();
    };
</script>
<template>
    <n-modal
        v-model:show="show"
        :mask-closable="false"
        preset="dialog"
        :title="$t('提示')"
        :content="$t('确定删除吗?')"
        :positive-text="$t('删除')"
        :negative-text="$t('取消')"
        :loading="loading"
        @positive-click="handleConfirm"
        @negative-click="show = false" />
</template>
