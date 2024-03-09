<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm, useParams, useGameVenueList, useLoading } from '@/hooks';
    import { postsaveapplicationSetting } from '@/api';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
    }
    const PARAMS = {
        gameVenueRebate: [],
    };
    const { gameVenueList } = useGameVenueList();

    const gameVenueListData = computed(() => {
        return gameVenueList.value.map(item => {
            return {
                gameVenueId: item.id,
                gameRebate: '',
            };
        });
    });

    const { t } = useI18n();
    const props = defineProps<Props>();
    const { formRef } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        ip: [
            { required: true, message: t('请输入IP'), trigger: ['blur', 'input'] },
            { pattern: /^(\d{1,3}\.){3}\d{1,3}$/, message: t('IP格式不正确'), trigger: 'blur' },
        ],
    };

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('GAME_REBATE_CONFIG')({ params: params.value });
            window.$notification?.success({ title: t('新增白名单'), duration: 1000 });
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = (key: number, value: any) => {
        console.log('key, value', key, value);

        // Update gameVenueList based on key and value
        // const updatedList = gameVenueList.map(item => {
        //     if (item[key] !== undefined) {
        //         return { ...item, [key]: value };
        //     }
        //     return item;
        // });
        // updateGameVenueList(updatedList); // Update gameVenueList using the provided function
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-100%">
        <h1 class="mb-20 flex-y-center text-20">
            <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
            {{ props.label }}
        </h1>

        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <template v-for="(item, index) in gameVenueList" :key="index">
                <n-form-item :label="item.gameCategoryEn" :required="true" path="ip">
                    <template #suffix>{{ '%' }}</template>
                    <n-input
                        v-model:value="gameVenueListData[index].gameRebate"
                        :placeholder="$t(' 站点名称')"
                        @update:value="value => handleUpdate(index, value)" />
                </n-form-item>
            </template>
            <n-space justify="center">
                <n-button type="success" @click="postData" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('保存') }}
                </n-button>
            </n-space>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
