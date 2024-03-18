<script lang="tsx" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';
    import { useLangStore } from '@/store';
    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const langStore = useLangStore();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const params = ref({ activeDetails: [] });
    const updateParentData = () => {
        emit('update:data', params.value, 'content');
    };
    const generateParamsArray = () => {
        if (props.curItemdetail.activeDetails.length > 0) {
            params.value.activeDetails = langStore.getlanguageLabel.map(item => {
                const curItemDetail = props.curItemdetail.activeDetails.find(cuurItem => cuurItem.language === item.langCode);
                const detailsValue = curItemDetail ? curItemDetail.details : '';

                return {
                    language: item.langCode,
                    details: detailsValue,
                };
            });
        } else {
            params.value.activeDetails = langStore.getlanguageLabel.map(item => {
                return {
                    language: item.langCode,
                    details: '',
                };
            });
        }
    };
    generateParamsArray();
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-1000">
        <h1 class="mb-20 flex-y-center text-14">
            {{ $t('APP端活动详情') }}
        </h1>
        <template v-for="(item, index) in params.activeDetails" :key="index">
            <h2 class="mb-20 flex-y-center text-12">{{ item.language }}</h2>
            <CustomEditor v-model:value="item.details" @blur="updateParentData" />
        </template>
    </n-card>
</template>

<style lang="scss" scoped></style>
