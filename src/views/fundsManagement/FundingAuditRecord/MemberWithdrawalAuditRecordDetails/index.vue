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
            title: t('注册时间'),
            key: 'registeredTime',
            align: 'center',
            width: 100,
        },
        {
            title: t('最后登录时间'),
            key: 'lastLoginTime',
            align: 'center',
            width: 100,
        },
        {
            title: t('最后下注时间'),
            key: 'lastBettingTime',
            align: 'center',
            width: 100,
        },
        {
            title: t('注册端'),
            key: 'registerDevice',
            align: 'center',
            width: 100,
        },
        {
            title: t('注册IP'),
            key: 'registerIp',
            align: 'center',
            width: 100,
        },
        {
            title: t('注册端设备编号'),
            key: 'registerDeviceNo',
            align: 'center',
            width: 100,
        },
        {
            title: t('注册域名'),
            key: 'registerDomain',
            align: 'center',
            width: 100,
        },
        {
            title: t('基层代理'),
            key: 'registerFoundation',
            align: 'center',
            width: 100,
        },
    ];

    const memberAccountCols: DataTableColumns<Request_API.MemberAccount> = [
        {
            title: t('会员账号'),
            key: 'memberAccount',
            align: 'center',
            width: 100,
        },
        {
            title: t('会员姓名'),
            key: 'memberName',
            align: 'center',
            width: 100,
        },
        {
            title: t('账户状态'),
            key: 'accountStatus',
            align: 'center',
            width: 100,
        },
        {
            title: t('VIP等级'),
            key: 'vipLevel',
            align: 'center',
            width: 100,
        },
        {
            title: t('备注'),
            key: 'remark',
            align: 'center',
            width: 100,
        },
        {
            title: t('绑定银行卡数量'),
            key: 'numOfConnectedBankCard',
            align: 'center',
            width: 100,
        },
        {
            title: t('累计总存款金额（元）'),
            key: 'depositAmount',
            align: 'center',
            width: 100,
        },
        {
            title: t('累计总存款次数'),
            key: 'depositCount',
            align: 'center',
            width: 100,
        },
        {
            title: t('累计总提款金额（元）'),
            key: 'withdrawalAmount',
            align: 'center',
            width: 100,
        },
        {
            title: t('累计总提款次数'),
            key: 'withdrawalCount',
            align: 'center',
            width: 100,
        },
        {
            title: t('累计总存提款差额（元）'),
            key: 'differenceAmount',
            align: 'center',
            width: 100,
        },
    ];

    const recentFundCols: DataTableColumns<Request_API.RecentFund> = [
        {
            title: t('上次提款时间'),
            key: 'lastWithdrawalTime',
            align: 'center',
            width: 100,
        },
        {
            title: t('上次提款金额'),
            key: 'lastWithdrawalAmount',
            align: 'center',
            width: 100,
        },
        {
            title: t('上次提款至本次提款间存款金额'),
            key: 'currentAmount',
            align: 'center',
            width: 100,
        },
        {
            title: t('上次提款方式'),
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
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space justify="space-between" align="center" class="mb-10">
            <n-h2 class="font-bold m-0">{{ t('会员提现审核详情') }}</n-h2>
            <n-space>
                <n-button type="default" @click="goToList">
                    {{ $t('返回') }}
                </n-button>
                <!-- <n-button type="success" @click="passAudit">
                    {{ $t('一审通过') }}
                </n-button>
                <n-button type="error" @click="rejectAudit">
                    {{ $t('一审拒绝') }}
                </n-button> -->
            </n-space>
        </n-space>
        <n-card content-style="padding: 8px" class="mb-20">
            <n-h4 class="font-bold m-0">{{ t('会员注册信息') }}</n-h4>
            <n-data-table :bordered="true" :single-line="false" :columns="memberRegistrationCols" :data="memberRegistrationData" />
        </n-card>

        <n-card content-style="padding: 8px" class="mb-20">
            <n-h4 class="font-bold m-0">{{ t('会员账号信息') }}</n-h4>
            <n-data-table :bordered="true" :single-line="false" :columns="memberAccountCols" :data="memberAccountData" />
        </n-card>

        <n-card content-style="padding: 8px" class="mb-20">
            <n-h4 class="font-bold m-0">{{ t('近期存提款信息') }}</n-h4>
            <n-data-table :bordered="true" :single-line="false" :columns="recentFundCols" :data="recentFundData" />
        </n-card>

        <n-card content-style="padding: 8px" class="mb-20">
            <n-h4 class="font-bold m-0">{{ t('本次提款信息') }}</n-h4>
            <n-table :bordered="true" :single-line="false" class="text-center">
                <tr>
                    <th>{{ t('订单号') }}</th>
                    <td>t20210506456</td>
                    <th>{{ t('订单来源') }}</th>
                    <td>PC</td>
                    <th>{{ t('提款IP') }}</th>
                    <td>192.168.1.1</td>
                    <th>{{ t('是否为首提') }}</th>
                    <td>否</td>
                    <th>{{ t('提款方式') }}</th>
                    <td>银行卡提款</td>
                </tr>
                <tr>
                    <th>{{ t('今日提款次数') }}</th>
                    <td>1</td>
                    <th>{{ t('单日提款总次数') }}</th>
                    <td>5</td>
                    <th>{{ t('今日提款总额') }}</th>
                    <td>0.00</td>
                    <th>{{ t('是否连续提款') }}</th>
                    <td>否</td>
                    <th>{{ t('') }}</th>
                    <td></td>
                </tr>
                <tr>
                    <th>{{ t('提款设备终端') }}</th>
                    <td :colspan="3">NS11243058</td>
                    <th>{{ t('提款绑定域名') }}</th>
                    <td :colspan="5">m.ty888.com</td>
                </tr>
                <tr>
                    <th :rowspan="2">{{ t('今日提款次数') }}</th>
                    <th :colspan="4">{{ t('单日提款总次数') }}</th>
                    <th :colspan="5">{{ t('单日提款总次数') }}</th>
                </tr>
                <tr>
                    <td :colspan="4">10000.00</td>
                    <td :colspan="5">10000.00</td>
                </tr>
            </n-table>
        </n-card>

        <n-card content-style="padding: 8px;" class="mb-20">
            <n-h4 class="font-bold mb-10">{{ t('审核信息') }}</n-h4>
            <n-row gutter="12">
                <n-col :span="6">
                    <n-text>{{ t('一审人') }}: {{ 'zale001' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('一审时间') }}: {{ '2019-09-16 17:00:55' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('一审时间') }}: {{ '2019-09-16 17:00:55' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('一审结果') }}: {{ '通过' }}</n-text>
                </n-col>
            </n-row>
            <n-row gutter="12">
                <n-col :span="6">
                    <n-text>{{ t('二审人') }}: {{ 'zale001' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('二审时间') }}: {{ '2019-09-16 17:00:55' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('二审时间') }}: {{ '2019-09-16 17:00:55' }}</n-text>
                </n-col>
                <n-col :span="6">
                    <n-text>{{ t('二审结果') }}: {{ '通过' }}</n-text>
                </n-col>
            </n-row>
        </n-card>
        <PassModal v-model:show="showPassModal" :id="(curItem.id as number)" @getData="getData" />
        <RejectModal v-model:show="showRejectModal" :id="(curItem.id as number)" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
