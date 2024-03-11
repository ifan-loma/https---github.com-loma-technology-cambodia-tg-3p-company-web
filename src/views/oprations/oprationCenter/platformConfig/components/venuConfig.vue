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

    const { t } = useI18n();
    const props = defineProps<Props>();
    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    // const rules: FormRules = {
    //     ip: [{ required: true, message: t('Please input'), trigger: ['blur', 'input'] }],
    // };
    // const rules: FormRules = {};

    // gameVenueList.value.forEach((_, index) => {
    //     rules[`gameVenueRebate.${index}.gameRebate`] = [{ required: true, message: t('Please input'), trigger: ['blur', 'input'] }];
    // });

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('GAME_REBATE_CONFIG')({ params: params.value });
            window.$notification?.success({ title: t('新增白名单'), duration: 1000 });
        } finally {
            setLoading(false);
        }
    };

    const generateParams = () => {
        params.value.gameVenueRebate = gameVenueList.value.map(item => {
            return {
                gameVenueId: item.id,
                gameRebate: item.gameRebate ?? 0,
            };
        });
    };

    watch(
        () => gameVenueList.value.length,
        n => {
            if (n) {
                generateParams();
            }
        },
    );
</script>

<template>
    {{ console.log('rules', rules) }}
    <n-card class="flex-1 p-5 max-w-1000 h-100%">
        <h1 class="mb-20 flex-y-center text-20">
            <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
            {{ props.label }}
        </h1>

        <CustomForm ref="formRef" :model="params" @handle="postData">
            <template v-for="(item, index) in gameVenueList" :key="index">
                <n-form-item :label="item.gameCategoryEn" :path="gameVenueRebate[index].gameRebate" :required="true">
                    <n-input-number
                        v-model:value="params.gameVenueRebate[index].gameRebate"
                        :placeholder="$t(' 站点名称')"
                        :precision="2"
                        :max="100"
                        :showButton="false">
                        <template #suffix>%</template>
                    </n-input-number>
                </n-form-item>
            </template>
            <n-space justify="center">
                <n-button type="success" @click="submit" :loading="loading">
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
