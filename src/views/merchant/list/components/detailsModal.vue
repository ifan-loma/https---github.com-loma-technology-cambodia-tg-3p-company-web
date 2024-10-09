<script lang="ts" setup>
    import { useCustomModal } from '@/hooks';
    import { type DataTableColumns } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
        currencyList: any;
        roleList: any;
        payerList: any;
        smsChannelList: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'showInfo', any): void;
    }

    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { showModal } = useCustomModal(props, emit);

    const tableRef = ref();

    const columns: DataTableColumns<Request_API.GameVenue> = [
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

    const downloadCsv = () => {
        tableRef.value?.downloadCsv(props.curItemdetail.merchantName + t('game_configuration'));
    };

    // const downloadInfo = () => {
    //     const addInfoRes = {
    //         merchantName: props.curItemdetail.merchantName,
    //         merchantCode: props.curItemdetail.merchantCode,
    //         merchantAccount: props.curItemdetail.merchantAccount,
    //         currency: props.currencyList.find((item: any) => item.currencyId === props.curItemdetail.currencyId)?.currencyName,
    //     };
    //     emit('showInfo', addInfoRes);
    // };
</script>

<template>
    <n-drawer v-model:show="showModal" :width="700" placement="right">
        <n-drawer-content closable :title="$t('merchant_details')">
            <n-card class="flex-1 p-5 max-w-1360">
                <div class="flex items-center justify-between mb-20">
                    <h3 class="flex-y-center">
                        <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                        {{ $t('basic_information_') }}
                    </h3>
                    <!-- <div>
                        <n-button class="text-12" tertiary round size="tiny" type="info" @click="downloadInfo">
                            {{ $t('download_materials') }}
                            <TheIcon class="ml-2" icon="ant-design:arrow-down-outlined" />
                        </n-button>
                    </div> -->
                </div>
                <n-row class="!mb-20">
                    <n-col :span="24">
                        <span class="font-700">{{ $t('Sub_merchant_name') }}：</span>
                        <span>
                            {{ curItemdetail.merchantName }}
                        </span>
                    </n-col>
                </n-row>
                <n-row class="!mb-20">
                    <n-col :span="8">
                        <span class="font-700">{{ $t('merchant_code_') }}：</span>
                        <span>{{ curItemdetail.merchantCode }}</span>
                    </n-col>
                    <n-col :span="8">
                        <span class="font-700">{{ $t('merchant_role') }}：</span>
                        <span>{{ curItemdetail.roleName }}</span>
                    </n-col>
                    <n-col :span="8">
                        <span class="font-700">{{ $t('merchant_initial') }}：</span>
                        <span>{{ curItemdetail.merchantAccount }}</span>
                    </n-col>
                </n-row>
                <n-row class="!mb-20">
                    <n-col :span="8">
                        <span class="font-700">{{ $t('merchant_status') }}：</span>
                        <n-button text type="success" v-if="curItemdetail.isEnabled">{{ $t('open') }}</n-button>
                        <n-button text type="error" v-else>{{ $t('disable') }}</n-button>
                    </n-col>
                    <n-col :span="8" class="flex items-center">
                        <span class="font-700">{{ $t('currency') }}：</span>
                        <n-button text v-if="curItemdetail.currencyId">
                            <n-avatar :src="currencyList.find(i => i.currencyId === curItemdetail.currencyId)?.currencyIcon" :size="18" round />
                            <span class="ml-4">{{ currencyList.find(i => i.currencyId === curItemdetail.currencyId)?.currencyName }}</span>
                        </n-button>
                    </n-col>
                </n-row>
                <n-row class="!mb-20">
                    <n-col :span="24">
                        <span class="font-700">{{ $t('merchant_notes') }}：</span>
                        <span>{{ curItemdetail.applicationNotes }}</span>
                    </n-col>
                </n-row>
                <n-row class="!mb-20">
                    <n-col :span="24">
                        <span class="font-700">{{ $t('creation_time') }}：</span>
                        <span>{{ curItemdetail.createdTime }}</span>
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="!mb-20">
                    <n-col :span="24">
                        <h3 class="mb-20 flex-y-center">
                            <TheIcon icon="ant-design:global-outlined" :size="22" class="mr-6" />
                            {{ $t('supported_languages') }}
                        </h3>
                        <n-grid x-gap="30" y-gap="15" :cols="5" v-if="curItemdetail.languageList && curItemdetail.languageList.length">
                            <n-gi v-for="(item, index) in curItemdetail.languageList" :key="index">
                                <n-button text>
                                    <n-avatar :src="item.languageIcon" :size="18" round />
                                    <span class="ml-4">{{ item.languageName }}</span>
                                </n-button>
                            </n-gi>
                        </n-grid>
                        <span v-else>{{ $t('no_data_available') }}</span>
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="mb-20">
                    <n-col :span="24">
                        <h3 class="mb-20 flex-y-center">
                            <TheIcon icon="ant-design:money-collect-outline" :size="22" class="mr-6" />
                            {{ $t('third-party_payment') }}
                        </h3>
                        <n-grid x-gap="30" y-gap="15" :cols="5" v-if="curItemdetail.providerIds && curItemdetail.providerIds.length">
                            <n-gi v-for="(item, index) in curItemdetail.providerIds" :key="index">
                                <n-tag type="success" class="w-100 justify-center">
                                    {{ payerList.find((i: any) => i.id === item)?.payerName }}
                                </n-tag>
                            </n-gi>
                        </n-grid>
                        <span v-else>{{ $t('no_data_available') }}</span>
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="mb-20">
                    <n-col :span="24">
                        <h3 class="mb-20 flex-y-center">
                            <TheIcon icon="ant-design:message-outlined" :size="22" class="mr-6" />
                            {{ $t('sms_configuration') }}
                        </h3>
                        <n-grid x-gap="30" y-gap="15" :cols="5" v-if="curItemdetail.smsChannel && curItemdetail.smsChannel.length">
                            <n-gi v-for="(item, index) in curItemdetail.smsChannel" :key="index">
                                <n-tag type="success" class="w-100 justify-center">
                                    {{ smsChannelList.find((i: any) => i.smsChannelId === item)?.name }}
                                </n-tag>
                            </n-gi>
                        </n-grid>
                        <span v-else>{{ $t('no_data_available') }}</span>
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="mb-20">
                    <n-col :span="24">
                        <h3 class="mb-20 flex-y-center">
                            <TheIcon icon="ant-design:gift-outlined" :size="22" class="mr-6" />
                            {{ $t('activity_configuration') }}
                        </h3>
                        <n-grid x-gap="30" y-gap="15" :cols="5" v-if="curItemdetail.activities && curItemdetail.activities.length">
                            <n-gi v-for="(item, index) in curItemdetail.activities" :key="index">
                                <n-tag type="info" class="w-100 justify-center">
                                    {{ item.activityName }}
                                </n-tag>
                            </n-gi>
                        </n-grid>
                        <span v-else>{{ $t('no_data_available') }}</span>
                    </n-col>
                </n-row>
                <n-divider dashed />
                <n-row class="mb-20">
                    <n-col :span="24">
                        <div class="flex mb-20 justify-between">
                            <h3 class="flex-y-center">
                                <TheIcon icon="ant-design:setting-outlined" :size="22" class="mr-6" />
                                {{ $t('game_configuration') }}
                            </h3>
                            <n-button class="text-12" tertiary round size="tiny" type="info" @click="downloadCsv">
                                {{ $t('export') }}
                                <TheIcon class="ml-2" :size="14" icon="ant-design:export-outlined" />
                            </n-button>
                        </div>
                        <CustomdataTable
                            ref="tableRef"
                            :max-height="300"
                            :flex-height="undefined"
                            :single-line="false"
                            :columns="columns"
                            :data="curItemdetail.merchantGameVenueVos || []" />
                    </n-col>
                </n-row>
            </n-card>
        </n-drawer-content>
    </n-drawer>
</template>
