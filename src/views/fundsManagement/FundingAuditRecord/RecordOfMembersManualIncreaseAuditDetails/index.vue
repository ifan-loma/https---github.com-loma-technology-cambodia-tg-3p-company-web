<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace } from 'naive-ui';
    import mockData from './mockData';
    import { PassModal, RejectModal, Modal } from './components';

    const { t } = useI18n();
    const route = useRoute();
    const router = useRouter();

    const curItem = ref<Request_API.Fund>({
        id: parseInt(route.params.id as string),
    });

    const showPassModal = ref(false);

    const showRejectModal = ref(false);

    const showPreviewImg = ref(false);

    const init = async () => {
        // const response = await getItem(parseInt(router.params.id as string));

        // curItem.value = response.data;
        curItem.value = {};
    };
    const goToList = () => {
        router.push('/fundsManagement/FundingAuditRecord/RecordOfMembersManualIncreaseAudit');
    };

    const memberRegistrationData = ref<Request_API.MemberRegistration[]>(mockData.memberRegistration);

    const memberAccountData = ref<Request_API.MemberAccount[]>(mockData.memberAccount);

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
    ];

    (memberRegistrationCols as []).forEach((item: any) => !item.render && (item.render = (row: any) => row[item.key] || '-'));
    (memberAccountCols as []).forEach((item: any) => !item.render && (item.render = (row: any) => row[item.key] || '-'));

    // const passAudit = () => {
    //     showPassModal.value = true;
    // };
    // const rejectAudit = () => {
    //     showRejectModal.value = true;
    // };

    const onShowPreviewImg = () => {
        showPreviewImg.value = true;
    };

    const getData = () => {
        init();
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space justify="space-between" align="center" class="mb-10">
            <n-h2 class="font-bold m-0">{{ t('会员人工加额审核详情') }}</n-h2>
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
            <n-h4 class="font-bold m-0">{{ t('本次提款信息') }}</n-h4>
            <n-table :bordered="true" :single-line="false" class="text-center">
                <tr>
                    <th>{{ t('申请人') }}</th>
                    <td>admin1</td>
                    <th>{{ t('申请时间') }}</th>
                    <td>2021-09-16 17:00:55</td>
                    <th>{{ t('申请原因') }}</th>
                    <td :colspan="3">活动金额给少了，人工补差</td>
                </tr>
                <tr>
                    <th>{{ t('调整类型') }}</th>
                    <td>会员活动</td>
                    <th>{{ t('活动类型') }}</th>
                    <td>首存活动</td>
                    <th>{{ t('活动ID') }}</th>
                    <td>12332132</td>
                    <th>{{ t('流水倍数') }}</th>
                    <td>1</td>
                </tr>
                <tr>
                    <th>{{ t('调整金额') }}</th>
                    <td>100</td>
                    <th>{{ t('预览图片') }}</th>
                    <td :colspan="1">
                        <n-button @click="onShowPreviewImg">{{ t('查看') }}</n-button>
                    </td>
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
        <Modal v-model:show="showPreviewImg" class="w-500" :hidenfooter="true">
            <n-image width="500" src="https://minio1.kk88819.net/kk-refactor-java-dev/upwork.png" />
        </Modal>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
