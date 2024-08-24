<!--
 * @Author: your name
 * @Date: 2024-07-31 14:39:36
 * @LastEditors: your name
 * @LastEditTime: 2024-08-01 11:32:20
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\config\platformConfig\components\venueConfig.vue
-->
<script lang="ts" setup>
    import { updateMerchantGameVenueRateAndGameRate } from '@/api';
    import { useCustomForm, useAllGameVenueList, useLoading } from '@/hooks';
    const { gameVenueList } = useAllGameVenueList();
    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const params = ref({
        gameVenueConfigurationList: [] as { gameVenueId: number; gameRebate: number }[],
    });

    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef, submit } = useCustomForm();

    const postData = async () => {
        setLoading(true);
        try {
            await updateMerchantGameVenueRateAndGameRate({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
        } finally {
            setLoading(false);
        }
    };

    const generateParams = () => {
        params.value.gameVenueConfigurationList =
            gameVenueList.value &&
            gameVenueList.value.map(item => {
                return {
                    gameVenueId: item.gameVenueId as number,
                    gameRebate: item.gameRebate ?? 0,
                };
            });
    };

    generateParams();

    watch(
        () => gameVenueList.value.length,
        () => {
            generateParams();
        },
    );
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000">
        <n-space vertical size="large">
            <h1 class="flex-y-center text-20">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                {{ props.label }}
            </h1>
            <CustomForm ref="formRef" :model="params" @handle="postData">
                <template v-if="params.gameVenueConfigurationList.length">
                    <n-form-item
                        v-for="(item, index) in params.gameVenueConfigurationList"
                        :key="item"
                        :label="gameVenueList[index].gameVenueNameCn"
                        :required="true"
                        :path="`gameVenueConfigurationList[${index}].gameRebate`"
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
                    <n-button type="success" @click="submit" :loading="loading" v-auth="'venuConfig'">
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
