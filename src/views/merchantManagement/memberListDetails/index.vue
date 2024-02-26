<script lang="ts" setup>
    import { type DataTableColumns } from 'naive-ui';
    import { getfindMerchantCompleteData } from '@/api';

    import { useRoute } from 'vue-router';

    const { t } = useI18n();

    const route = useRoute();
    const merchantDetails = ref<Request_API.MerchantCompleteDataRes>();

    const _getfindMerchantCompleteData = async () => {
        const { datas } = await getfindMerchantCompleteData(Number(route.params.id));
        merchantDetails.value = datas;
    };

    const columns: DataTableColumns<Request_API.loginLogResult> = [
        {
            title: t('接入游戏'),
            key: 'gameVenueNameEn',
            align: 'center',
            width: 50,
        },
        {
            title: t('代理游戏费率（%）'),
            key: 'rate',
            align: 'center',
            width: 50,
        },
    ];

    _getfindMerchantCompleteData();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <h1 class="text-20 mb-10">{{ $t('商户详情') }}</h1>
        <n-card class="flex-1 p-5 max-w-1360">
            <n-space vertical v-if="merchantDetails">
                <h3 class="mb-20 flex-y-center">
                    <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                    {{ $t('基础信息') }}
                </h3>
                <n-row class="!mb-20">
                    <n-col :span="6">
                        <h4>{{ $t('商户名称') }}:</h4>
                        <p>{{ merchantDetails.merchantName }}</p>
                    </n-col>
                    <n-col :span="6">
                        <h4>{{ $t('商户编码') }}:</h4>
                        <p>{{ merchantDetails.merchantCode }}</p>
                    </n-col>
                    <n-col :span="6">
                        <h4>{{ $t('商户状态') }}:</h4>
                        <NTag type="success" v-if="merchantDetails.status">{{ $t('开启') }}</NTag>
                        <NTag type="error" v-else>{{ $t('停用') }}</NTag>
                    </n-col>
                    <n-col :span="6">
                        <h4>{{ $t('注册短信码验证') }}：</h4>
                        <NTag type="success" v-if="merchantDetails.registrationSms">{{ $t('开启') }}</NTag>
                        <NTag type="error" v-else>{{ $t('停用') }}</NTag>
                    </n-col>
                </n-row>
                <n-row class="!mb-20">
                    <n-col :span="6">
                        <h4>{{ $t('支持语言') }}</h4>
                        <NTag class="mr-6 mb-6" v-for="item in merchantDetails.languageList" :key="item.languageCode">
                            {{ item?.languageName }}
                        </NTag>
                    </n-col>
                    <n-col :span="6">
                        <h4>{{ $t('币种') }}:</h4>
                        <NTag type="info" class="mr-6 mb-6" v-for="item in merchantDetails.currencyList" :key="item.currencyCode">
                            {{ item.currencyName }}
                        </NTag>
                    </n-col>
                    <n-col :span="6">
                        <h4>{{ $t('创建时间') }}:</h4>
                        <p>{{ merchantDetails.createdTime }}</p>
                    </n-col>
                    <n-col :span="6">
                        <h4>{{ $t('商户备注') }}:</h4>
                        <p class="text-ellipsis">{{ merchantDetails.applicationNotes }}</p>
                    </n-col>
                </n-row>
                <n-row class="!mb-20">
                    <n-col :span="6">
                        <h4>{{ $t('代理模式') }}</h4>
                        <p class="text-ellipsis">{{ merchantDetails.agentMode === 1 ? $t('三级代理') : $t('无限代理') }}</p>
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="mb-20">
                    <n-col :span="24">
                        <h3 class="mb-20 flex-y-center">
                            <TheIcon icon="ant-design:setting-outlined" :size="22" class="mr-6" />
                            {{ $t('游戏配置信息') }}
                        </h3>
                        <CustomdataTable
                            :flex-height="undefined"
                            class="w-800"
                            :remote="true"
                            :single-line="false"
                            :columns="columns"
                            :data="merchantDetails.gameVenues || []" />
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="mb-20">
                    <n-col :span="24">
                        <h3 class="mb-20 flex-y-center">
                            <TheIcon icon="ant-design:money-collect-outline" :size="22" class="mr-6" />
                            {{ $t('支付配置信息') }}
                        </h3>
                        <p>
                            <span class="font-bold mr-5">{{ $t('充值通道') }}:</span>
                            <NTag type="success" class="mr-6 mb-6" v-for="item in merchantDetails.onlineTopUp" :key="item.topUpName">
                                {{ item.topUpName }}
                            </NTag>
                        </p>
                        <p>
                            <span class="font-bold mr-5">{{ $t('提款通道') }}:</span>
                            <NTag type="info" class="mr-6 mb-6" v-for="item in merchantDetails.onlineWithdrawal" :key="item.withdrawalsName">
                                {{ item.withdrawalsName }}
                            </NTag>
                        </p>
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="mb-20">
                    <n-col :span="24">
                        <h3 class="mb-20 flex-y-center">
                            <TheIcon icon="ant-design:message-outlined" :size="22" class="mr-6" />
                            {{ $t('短信配置信息') }}
                        </h3>
                        <p>
                            <span class="font-bold mr-5">{{ $t('短信渠道') }}:</span>
                            <NTag type="info" class="mr-6 mb-6" v-for="item in merchantDetails.smsChannel" :key="item.smsChannelName">
                                {{ item.smsChannelName }}
                            </NTag>
                        </p>
                    </n-col>
                </n-row>
            </n-space>
            <n-space v-else vertical>
                <n-space class="!mb-20">
                    <n-skeleton height="26px" circle />
                    <n-skeleton height="26px" width="100px" :sharp="false" />
                </n-space>
                <n-row class="!mb-20" v-for="item in 2" :key="item">
                    <n-col :span="6" v-for="item in 4" :key="item">
                        <n-skeleton height="22px" width="80%" :sharp="false" />
                        <n-skeleton class="mt-4" height="22px" width="80%" :sharp="false" />
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="mb-20">
                    <n-col :span="24">
                        <n-space class="!mb-20">
                            <n-skeleton height="26px" circle />
                            <n-skeleton height="26px" width="100px" :sharp="false" />
                        </n-space>
                        <n-skeleton height="196px" width="800px" :sharp="false" />
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="mb-20">
                    <n-col :span="24">
                        <n-space class="!mb-20">
                            <n-skeleton height="26px" circle />
                            <n-skeleton height="26px" width="100px" :sharp="false" />
                        </n-space>
                        <n-skeleton height="22px" width="300px" :sharp="false" />
                        <n-skeleton class="mt-4" height="22px" width="300px" :sharp="false" />
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="mb-20">
                    <n-col :span="24">
                        <n-space class="!mb-20">
                            <n-skeleton height="26px" circle />
                            <n-skeleton height="26px" width="100px" :sharp="false" />
                        </n-space>
                        <n-skeleton class="mt-4" height="22px" width="300px" :sharp="false" />
                    </n-col>
                </n-row>
            </n-space>
        </n-card>
    </CommonPage>
</template>
