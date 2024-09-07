<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace } from 'naive-ui';
    import mockData from './mockData';
    import { PassModal, RejectModal } from './components';

    const { t } = useI18n();
    const route = useRoute();
    const router = useRouter();

    const curItem = ref<Request_API.Fund>({
        id: parseInt(route.params.id as string),
    });

    const showPassModal = ref(false);

    const showRejectModal = ref(false);

    const init = async () => {
        // const response = await getItem(parseInt(router.params.id as string));

        // curItem.value = response.data;
        curItem.value = {};
    };
    const goToList = () => {
        router.push('/fundsManagement/FundingAuditRecord/MemberWithdrawalAuditRecord');
    };

    const memberRegistrationData = ref<Request_API.MemberRegistration[]>(mockData.memberRegistration);

    const memberAccountData = ref<Request_API.MemberAccount[]>(mockData.memberAccount);

    const recentFundData = ref<Request_API.RecentFund[]>(mockData.recentFund);

    const memberRegistrationCols: DataTableColumns<Request_API.MemberRegistration> = [
        {
            title: t('registration_time'),
            key: 'registeredTime',
            align: 'center',
            width: 100,
        },
        {
            title: t('last_login_time'),
            key: 'lastLoginTime',
            align: 'center',
            width: 100,
        },
        {
            title: t('last_bet'),
            key: 'lastBettingTime',
            align: 'center',
            width: 100,
        },
        {
            title: t('registration_endpoint'),
            key: 'registerDevice',
            align: 'center',
            width: 100,
        },
        {
            title: t('registration_ip'),
            key: 'registerIp',
            align: 'center',
            width: 100,
        },
        {
            title: t('registration_device'),
            key: 'registerDeviceNo',
            align: 'center',
            width: 100,
        },
        {
            title: t('registration_domain'),
            key: 'registerDomain',
            align: 'center',
            width: 100,
        },
        {
            title: t('grassroots_agent'),
            key: 'registerFoundation',
            align: 'center',
            width: 100,
        },
    ];

    const memberAccountCols: DataTableColumns<Request_API.MemberAccount> = [
        {
            title: t('member_account_'),
            key: 'memberAccount',
            align: 'center',
            width: 100,
        },
        {
            title: t('member_name'),
            key: 'memberName',
            align: 'center',
            width: 100,
        },
        {
            title: t('account_status'),
            key: 'accountStatus',
            align: 'center',
            width: 100,
        },
        {
            title: t('vip_level'),
            key: 'vipLevel',
            align: 'center',
            width: 100,
        },
        {
            title: t('remarks_'),
            key: 'remark',
            align: 'center',
            width: 100,
        },
        {
            title: t('number_of_linked'),
            key: 'numOfConnectedBankCard',
            align: 'center',
            width: 100,
        },
        {
            title: t('total_deposit_amount_(yuan)'),
            key: 'depositAmount',
            align: 'center',
            width: 100,
        },
        {
            title: t('total_deposit'),
            key: 'depositCount',
            align: 'center',
            width: 100,
        },
        {
            title: t('total_withdrawal_amount_(yuan)'),
            key: 'withdrawalAmount',
            align: 'center',
            width: 100,
        },
        {
            title: t('total_withdrawal'),
            key: 'withdrawalCount',
            align: 'center',
            width: 100,
        },
        {
            title: t('total_deposit_and'),
            key: 'differenceAmount',
            align: 'center',
            width: 100,
        },
    ];

    const recentFundCols: DataTableColumns<Request_API.RecentFund> = [
        {
            title: t('last_withdrawal'),
            key: 'lastWithdrawalTime',
            align: 'center',
            width: 100,
        },
        {
            title: t('last_withdrawal_amount'),
            key: 'lastWithdrawalAmount',
            align: 'center',
            width: 100,
        },
        {
            title: t('deposit_amount_between'),
            key: 'currentAmount',
            align: 'center',
            width: 100,
        },
        {
            title: t('last_withdrawal_method'),
            key: 'lastWithdrawalMethod',
            align: 'center',
            width: 100,
        },
    ];

    (memberRegistrationCols as []).forEach((item: any) => !item.render && (item.render = (row: any) => row[item.key] || '-'));

    (memberAccountCols as []).forEach((item: any) => !item.render && (item.render = (row: any) => row[item.key] || '-'));

    (recentFundCols as []).forEach((item: any) => !item.render && (item.render = (row: any) => row[item.key] || '-'));

    // const passAudit = () => {
    //     showPassModal.value = true;
    // };
    // const rejectAudit = () => {
    //     showRejectModal.value = true;
    // };

    const getData = () => {
        init();
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space justify="space-between" align="center" class="mb-10">
            <n-h2 class="font-bold m-0">{{ t('member_withdrawal') }}</n-h2>
            <n-space>
                <n-button type="default" @click="goToList">
                    {{ $t('return') }}
                </n-button>
                <!-- <n-button type="success" @click="passAudit">
                    {{ $t('first_review_approved') }}
                </n-button>
                <n-button type="error" @click="rejectAudit">
                    {{ $t('first_review_rejected') }}
                </n-button> -->
            </n-space>
        </n-space>
        <n-card content-style="padding: 8px" class="mb-20">
            <n-h4 class="font-bold m-0">{{ t('member_registration') }}</n-h4>
            <n-data-table :bordered="true" :single-line="false" :columns="memberRegistrationCols" :data="memberRegistrationData" />
        </n-card>

        <n-card content-style="padding: 8px" class="mb-20">
            <n-h4 class="font-bold m-0">{{ t('member_account_information') }}</n-h4>
            <n-data-table :bordered="true" :single-line="false" :columns="memberAccountCols" :data="memberAccountData" />
        </n-card>

        <n-card content-style="padding: 8px" class="mb-20">
            <n-h4 class="font-bold m-0">{{ t('recent_deposit') }}</n-h4>
            <n-data-table :bordered="true" :single-line="false" :columns="recentFundCols" :data="recentFundData" />
        </n-card>

        <n-card content-style="padding: 8px" class="mb-20">
            <n-h4 class="font-bold m-0">{{ t('current_withdrawal') }}</n-h4>
            <n-table :bordered="true" :single-line="false" class="text-center">
                <tr>
                    <th>{{ t('order_number') }}</th>
                    <td>t20210506456</td>
                    <th>{{ t('order_source') }}</th>
                    <td>PC</td>
                    <th>{{ t('withdrawal_ip') }}</th>
                    <td>192.168.1.1</td>
                    <th>{{ t('is_this') }}</th>
                    <td>{{ t('no') }}</td>
                    <th>{{ t('withdrawal_method') }}</th>
                    <td>{{ t('bank_card_withdrawal') }}</td>
                </tr>
                <tr>
                    <th>{{ t('total_withdrawal_count') }}</th>
                    <td>1</td>
                    <th>{{ t('total_withdrawal_count_in') }}</th>
                    <td>5</td>
                    <th>{{ t('total_withdrawal_amount_today') }}</th>
                    <td>0.00</td>
                    <th>{{ t('is_this_a') }}</th>
                    <td>{{ t('no') }}</td>
                    <th>{{ t('') }}</th>
                    <td></td>
                </tr>
                <tr>
                    <th>{{ t('withdrawal_device') }}</th>
                    <td :colspan="3">NS11243058</td>
                    <th>{{ t('withdrawal_linked') }}</th>
                    <td :colspan="5">m.ty888.com</td>
                </tr>
                <tr>
                    <th :rowspan="2">{{ t('total_withdrawal_count') }}</th>
                    <th :colspan="4">{{ t('total_withdrawal_count_in') }}</th>
                    <th :colspan="5">{{ t('total_withdrawal_count_in') }}</th>
                </tr>
                <tr>
                    <td :colspan="4">10000.00</td>
                    <td :colspan="5">10000.00</td>
                </tr>
            </n-table>
        </n-card>

        <n-card content-style="padding: 8px;" class="mb-20">
            <n-h4 class="font-bold mb-10">{{ t('review_information') }}</n-h4>
            <n-row gutter="12">
                <n-col :span="6">
                    <n-text>{{ t('first_reviewer') }}: {{ 'zale001' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('first_review_time') }}: {{ '2019-09-16 17:00:55' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('first_review_time') }}: {{ '2019-09-16 17:00:55' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('first_review_result') }}: {{ t('through') }}</n-text>
                </n-col>
            </n-row>
            <n-row gutter="12">
                <n-col :span="6">
                    <n-text>{{ t('second_reviewer') }}: {{ 'zale001' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('second_review_time') }}: {{ '2019-09-16 17:00:55' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('second_review_time') }}: {{ '2019-09-16 17:00:55' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('second_review_result') }}: {{ t('through') }}</n-text>
                </n-col>
            </n-row>
        </n-card>
        <PassModal v-model:show="showPassModal" :id="(curItem.id as number)" @getData="getData" />
        <RejectModal v-model:show="showRejectModal" :id="(curItem.id as number)" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
