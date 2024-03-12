const memberRegistration: Request_API.MemberRegistration[] = [
    {
        registeredTime: '2019-09-16 17:00:55',
        lastLoginTime: '2019-09-16 17:00:55',
        lastBettingTime: '2019-09-16 17:00:55',
        registerDevice: 'PC',
        registerIp: '192.168.0.1',
        registerDeviceNo: 'NS11243058',
        registerDomain: 'm.ty888.com',
        registerFoundation: 'zale01',
    },
];

const memberAccount: Request_API.MemberAccount[] = [
    {
        memberAccount: 'zale01',
        memberName: '王二',
        accountStatus: '正常',
        vipLevel: '1级',
        remark: '-',
        numOfConnectedBankCard: 3,
        depositAmount: 100,
        depositCount: 100,
        withdrawalAmount: 50,
        withdrawalCount: 50,
        differenceAmount: 50,
    },
];

const recentFund: Request_API.RecentFund[] = [
    {
        lastWithdrawalTime: '2019-09-16 17:00:55',
        lastWithdrawalAmount: 10000,
        currentAmount: 10000,
        lastWithdrawalMethod: '银行卡提款',
    },
];

export default {
    memberRegistration,
    memberAccount,
    recentFund,
};
