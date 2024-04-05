<script lang="ts" setup>
    import { useCustomForm, useLoading } from '@/hooks';
    import { postsaveapplicationSetting } from '@/api';
    import { useGameVenueStore } from '@/store';
    const gameVenueStore = useGameVenueStore();
    console.log('gameVenueStore.gameVenueList111111111', gameVenueStore.gameVenueList);
    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const params = ref({
        gameVenueRebate: [] as { gameVenueId: number; gameRebate: number }[],
    });

    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef, submit } = useCustomForm();

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('GAME_REBATE_CONFIG')({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
        } finally {
            setLoading(false);
        }
    };

    const generateParams = () => {
        params.value.gameVenueRebate = gameVenueStore.gameVenueList.map(item => {
            return {
                gameVenueId: item.id as number,
                gameRebate: item.gameRebate ?? 0,
            };
        });
    };

    generateParams();
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000">
        <n-space vertical size="large">
            <h1 class="flex-y-center text-20">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                {{ props.label }}
            </h1>
            <CustomForm ref="formRef" :model="params" @handle="postData">
                <template v-if="params.gameVenueRebate.length">
                    <n-form-item
                        v-for="(item, index) in params.gameVenueRebate"
                        :key="item"
                        :label="gameVenueStore.gameVenueList[index].gameVenueNameCn"
                        :required="true"
                        :path="`gameVenueRebate[${index}].gameRebate`"
                        :rule="{
                            required: true,
                            message: `${$t('请输入')}`,
                            trigger: ['input', 'blur'],
                            type: 'number',
                        }">
                        <n-input-number v-model:value="item.gameRebate" :precision="2" :max="100" :showButton="false">
                            <template #suffix>%</template>
                        </n-input-number>
                    </n-form-item>
                </template>
                <n-space justify="center">
                    <n-button type="success" @click="submit" :loading="loading">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('保存') }}
                    </n-button>
                </n-space>
            </CustomForm>
        </n-space>
    </n-card>
</template>

<style lang="scss" scoped></style>
