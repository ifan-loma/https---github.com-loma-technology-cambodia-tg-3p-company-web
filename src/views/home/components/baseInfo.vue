<script setup lang="tsx">
    import { getfindSmsChannelList } from '@/api';
    import { useCurrencyList, usePayerList } from '@/hooks';
    import { useUserStore } from '@/store';
    import { DataTableColumns } from 'naive-ui';
    const merchantInfo = computed(() => useUserStore().getMechantInfo) as any;

    const { currencyList } = useCurrencyList();
    const { payerList } = usePayerList();

    const { t } = useI18n();
    //获取短信通道列表
    const smsChannelList = ref<any[]>([]);
    const getSmsChannelList = async () => {
        try {
            const { datas } = await getfindSmsChannelList();
            smsChannelList.value = datas as any;
        } catch (err) {
            console.log(err);
        }
    };

    const columns: DataTableColumns = [
        {
            title: t('access_games'),
            key: 'gameVenueName',
            align: 'center',
            width: 150,
        },
        {
            title: t('agent_game') + '(%)',
            key: 'rate',
            align: 'center',
            width: 150,
        },
        {
            title: t('wash_code') + '(%)',
            key: 'gameRebate',
            align: 'center',
            width: 150,
        },
    ];

    onBeforeMount(() => {
        getSmsChannelList();
        useUserStore().setMerchantInfo();
    });
</script>

<template>
    <n-list bordered>
        <n-collapse arrow-placement="right">
            <n-collapse-item name="1">
                <template #header>
                    <div class="py-12 pl-20">
                        <n-button text type="primary" class="font-700 text-16">
                            <template #icon>
                                <TheIcon icon="lucide:info"></TheIcon>
                            </template>
                            {{ $t('merchant_information') }}
                        </n-button>
                    </div>
                </template>
                <div class="p-15">
                    <n-grid :cols="6" y-gap="25" x-gap="25">
                        <n-gi>
                            <n-statistic :label="$t('merchant_name')">
                                <template #default>
                                    <span class="text-14">{{ merchantInfo.merchantName }}</span>
                                </template>
                            </n-statistic>
                        </n-gi>
                        <n-gi>
                            <n-statistic :label="$t('merchant_code_')">
                                <template #default>
                                    <span class="text-14">{{ merchantInfo.merchantCode }}</span>
                                </template>
                            </n-statistic>
                        </n-gi>
                        <n-gi>
                            <n-statistic :label="$t('merchant_role')">
                                <template #default>
                                    <span class="text-14">{{ merchantInfo.roleName }}</span>
                                </template>
                            </n-statistic>
                        </n-gi>
                        <n-gi>
                            <n-statistic :label="$t('merchant_initial')">
                                <template #default>
                                    <span class="text-14">{{ merchantInfo.merchantAccount }}</span>
                                </template>
                            </n-statistic>
                        </n-gi>
                        <n-gi>
                            <n-statistic :label="$t('merchant_status')">
                                <template #default>
                                    <n-button text type="success" v-if="merchantInfo.isEnabled">{{ $t('open') }}</n-button>
                                    <n-button text type="error" v-else>{{ $t('disable') }}</n-button>
                                </template>
                            </n-statistic>
                        </n-gi>
                        <n-gi>
                            <n-statistic :label="$t('currency')">
                                <template #default>
                                    <n-button text v-if="merchantInfo.currencyId">
                                        <n-avatar
                                            :src="currencyList.find((i:any) => i.currencyId === merchantInfo.currencyId)?.currencyIcon"
                                            :size="18"
                                            round />
                                        <span class="ml-4">
                                            {{ currencyList.find((i:any) => i.currencyId === merchantInfo.currencyId)?.currencyName }}({{
                                                currencyList.find((i:any) => i.currencyId === merchantInfo.currencyId).symbol














                                            }})
                                        </span>
                                    </n-button>
                                </template>
                            </n-statistic>
                        </n-gi>
                        <n-gi>
                            <n-statistic :label="$t('creation_time')">
                                <template #default>
                                    <span class="text-14">{{ merchantInfo.createdTime }}</span>
                                </template>
                            </n-statistic>
                        </n-gi>

                        <n-gi>
                            <n-statistic :label="$t('third_party_payment')">
                                <template #default>
                                    <div class="flex">
                                        <div class="flex h-39 items-center mr-4" v-for="(item, index) in merchantInfo.providerIds" :key="index">
                                            <n-tag type="primary" size="small">
                                                {{ payerList.find((i: any) => i.id === item)?.payerName }}
                                            </n-tag>
                                        </div>
                                    </div>
                                </template>
                            </n-statistic>
                        </n-gi>
                        <n-gi :span="3">
                            <n-statistic :label="$t('sms_configuration')">
                                <template #default>
                                    <div class="flex">
                                        <div class="flex h-39 items-center mr-4" v-for="(item, index) in merchantInfo.smsChannel" :key="index">
                                            <n-tag type="primary" size="small">
                                                {{ smsChannelList.find((i: any) => i.smsChannelId === item)?.name }}
                                            </n-tag>
                                        </div>
                                    </div>
                                </template>
                            </n-statistic>
                        </n-gi>
                        <n-gi :span="12">
                            <n-statistic :label="$t('supported_languages')">
                                <template #default>
                                    <div class="flex">
                                        <div class="flex h-39 items-center mr-25" v-for="(item, index) in merchantInfo.languageList" :key="index">
                                            <n-avatar :src="item.languageIcon" :size="18" round />
                                            <span class="text-14 ml-4">{{ item.languageName }}</span>
                                        </div>
                                    </div>
                                </template>
                            </n-statistic>
                        </n-gi>
                        <n-gi :span="12">
                            <n-statistic :label="$t('activity_configuration')">
                                <template #default>
                                    <div class="flex">
                                        <div class="flex h-39 items-center mr-4" v-for="(item, index) in merchantInfo.activities" :key="index">
                                            <n-tag type="primary" size="small">
                                                {{ item.activityName }}
                                            </n-tag>
                                        </div>
                                    </div>
                                </template>
                            </n-statistic>
                        </n-gi>
                        <n-gi :span="6">
                            <n-statistic :label="$t('game_configuration')">
                                <template #default>
                                    <CustomdataTable
                                        ref="tableRef"
                                        :max-height="240"
                                        :flex-height="undefined"
                                        :single-line="false"
                                        :columns="columns"
                                        :data="merchantInfo.merchantGameVenueVos || []" />
                                </template>
                            </n-statistic>
                        </n-gi>
                    </n-grid>
                </div>
            </n-collapse-item>
        </n-collapse>
    </n-list>
</template>
