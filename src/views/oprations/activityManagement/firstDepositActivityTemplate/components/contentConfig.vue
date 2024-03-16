<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';
    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const formData = ref(props.curItemdetail);

    const updateParentData = () => {
        emit('update:data', formData.activeDetail, 'content');
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-1000">
        <h1 class="mb-20 flex-y-center text-14">
            {{ $t('APP端活动详情') }}
        </h1>
        <h2 class="mb-20 flex-y-center text-12">{{ $t('中文') }}</h2>
        <CustomEditor />
        <h2 class="my-20 flex-y-center text-14">
            {{ $t('英文') }}
        </h2>

        <CustomEditor v-model:value="formData.activeDetail" @change="updateParentData" />
    </n-card>
</template>

<style lang="scss" scoped></style>
