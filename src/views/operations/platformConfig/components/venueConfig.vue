<script lang="ts" setup>
    import { queryMerchantGameCode, updateMerchantGameVenueRateAndGameRate } from '@/api';
    import { useAllGameVenueList, useCustomForm, useLoading } from '@/hooks';
    const { gameVenueList } = useAllGameVenueList();
    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const params = ref({
        gameVenueConfigurationList: [] as { gameVenueCode: string; gameRebate: number }[],
    });

    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef, submit } = useCustomForm();

    const postData = async () => {
        setLoading(true);
        try {
            await updateMerchantGameVenueRateAndGameRate({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
        } finally {
            setLoading(false);
        }
    };

    const generateParams = async () => {
        try {
            const { datas } = await queryMerchantGameCode();
            params.value.gameVenueConfigurationList =
                datas &&
                datas.map((item: any) => {
                    return {
                        gameVenueCode: item.gameVenueCode,
                        gameRebate: item.gameRebate ?? 0,
                    };
                });
        } catch (err) {}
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
                    <n-grid x-gap="12" :cols="3">
                        <n-gi v-for="(item, index) in params.gameVenueConfigurationList" :key="item">
                            <n-form-item
                                :label="gameVenueList[index]?.gameVenueName"
                                :required="true"
                                :path="`gameVenueConfigurationList[${index}].gameRebate`"
                                :rule="{
                                    required: true,
                                    message: `${$t('please_enter')}`,
                                    trigger: ['input', 'blur'],
                                    type: 'number',
                                }">
                                <n-input-number v-model:value="item.gameRebate" :precision="2" :max="100" :min="0" :showButton="false" class="!w-140">
                                    <template #suffix>%</template>
                                </n-input-number>
                            </n-form-item>
                        </n-gi>
                    </n-grid>
                </template>
                <n-space justify="center">
                    <n-button type="success" @click="submit" :loading="loading" v-auth="'venuConfig'">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </n-space>
            </CustomForm>
        </n-space>
    </n-card>
</template>

<style lang="scss" scoped></style>
