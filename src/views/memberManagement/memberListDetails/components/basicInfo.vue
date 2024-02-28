<script lang="ts" setup>
    import { useRoute } from 'vue-router';
    import { getfindMerchantCompleteData } from '@/api';

    const route = useRoute();
    const merchantDetails = ref<Request_API.MerchantCompleteDataRes>();
    const _getfindMerchantCompleteData = async () => {
        const { datas } = await getfindMerchantCompleteData(Number(route.params.id));
        merchantDetails.value = datas;
    };

    _getfindMerchantCompleteData();
</script>

<template>
    <h1 class="text-20 mb-10">{{ $t('商户详情') }}</h1>
    <n-card class="flex-1 p-5 max-w-1360">
        <n-space vertical v-if="merchantDetails">
            <h3 class="mb-20 flex-y-center">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                {{ $t('概要信息') }}
            </h3>
            <n-row class="!mb-20">
                <n-col :span="6">
                    <h4>{{ $t('会员账号') }}:</h4>
                    <p>{{ merchantDetails.merchantName }}</p>
                </n-col>
                <n-col :span="6">
                    <h4>{{ $t('人人代账号') }}:</h4>
                    <p>{{ merchantDetails.merchantCode }}</p>
                </n-col>
                <n-col :span="6">
                    <h4>{{ $t('帐号状态') }}:</h4>
                    <NTag type="success" v-if="merchantDetails.status">{{ $t('开启') }}</NTag>
                    <NTag type="error" v-else>{{ $t('停用') }}</NTag>
                </n-col>
                <n-col :span="6">
                    <h4>{{ $t('注册端') }}：</h4>
                    <NTag type="success" v-if="merchantDetails.registrationSms">{{ $t('开启') }}</NTag>
                    <NTag type="error" v-else>{{ $t('停用') }}</NTag>
                </n-col>
            </n-row>
            <n-row class="!mb-20">
                <n-col :span="6">
                    <h4>{{ $t('注册时间') }}:</h4>
                    <NTag class="mr-6 mb-6" v-for="item in merchantDetails.languageList" :key="item.languageCode">
                        {{ item?.languageName }}
                    </NTag>
                </n-col>
                <n-col :span="6">
                    <h4>{{ $t('注册IP') }}:</h4>
                    <NTag type="info" class="mr-6 mb-6" v-for="item in merchantDetails.currencyList" :key="item.currencyCode">
                        {{ item.currencyName }}
                    </NTag>
                </n-col>
                <n-col :span="6">
                    <h4>{{ $t('注册域名') }}:</h4>
                    <p>{{ merchantDetails.createdTime }}</p>
                </n-col>
                <n-col :span="6">
                    <h4>{{ $t('离线天数') }}:</h4>
                    <p class="text-ellipsis">{{ merchantDetails.applicationNotes }}</p>
                </n-col>
            </n-row>
            <n-row class="!mb-20">
                <n-col :span="6">
                    <h4>{{ $t('基层代理') }}:</h4>
                    <p class="text-ellipsis">{{ merchantDetails.agentMode === 1 ? $t('三级代理') : $t('无限代理') }}</p>
                </n-col>
            </n-row>
            <n-divider dashed />

            <n-row class="mb-20">
                <n-col :span="24">
                    <h3 class="mb-20 flex-y-center">
                        <TheIcon icon="ant-design:money-collect-outline" :size="22" class="mr-6" />
                        {{ $t('个人资料') }}
                    </h3>
                    <n-row class="!mb-20">
                        <n-col :span="6">
                            <h4>{{ $t('姓名') }}:</h4>
                            <NTag class="mr-6 mb-6" v-for="item in merchantDetails.languageList" :key="item.languageCode">
                                {{ item?.languageName }}
                            </NTag>
                        </n-col>
                        <n-col :span="6">
                            <h4>{{ $t('性别') }}:</h4>
                            <NTag type="info" class="mr-6 mb-6" v-for="item in merchantDetails.currencyList" :key="item.currencyCode">
                                {{ item.currencyName }}
                            </NTag>
                        </n-col>
                        <n-col :span="6">
                            <h4>{{ $t('出生日期') }}:</h4>
                            <p>{{ merchantDetails.createdTime }}</p>
                        </n-col>
                        <n-col :span="6">
                            <h4>{{ $t('手机号码') }}:</h4>
                            <p class="text-ellipsis">{{ merchantDetails.applicationNotes }}</p>
                        </n-col>
                    </n-row>
                    <n-row class="!mb-20">
                        <n-col :span="6">
                            <h4>{{ $t('邮箱') }}:</h4>
                            <p class="text-ellipsis">{{ merchantDetails.agentMode === 1 ? $t('三级代理') : $t('无限代理') }}</p>
                        </n-col>
                    </n-row>
                </n-col>
            </n-row>
            <n-divider dashed />
            <n-row class="mb-20">
                <n-col :span="24">
                    <h3 class="mb-20 flex-y-center">
                        <TheIcon icon="ant-design:message-outlined" :size="22" class="mr-6" />
                        {{ $t('VIP信息') }}
                    </h3>

                    <n-flex justify="space-evenly" size="large">
                        <div class="w-200">
                            <n-progress class="mb-10" type="line" :percentage="60" :indicator-placement="'inside'" />
                            {{ $t('升级)有效投注') }}
                        </div>
                        <div class="w-200">
                            <n-progress class="mb-10" type="line" :percentage="60" :indicator-placement="'inside'" />
                            (保级: 2019-12-31)有效投注
                        </div>

                        <div>
                            <h4 class="inline mr-10">{{ $t('VIP等级') }}:</h4>
                            <span>{{ merchantDetails.applicationNotes }}</span>
                        </div>
                    </n-flex>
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
</template>

<style lang="scss" scoped></style>
