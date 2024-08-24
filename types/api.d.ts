declare namespace Request_API {
    interface pageType<T> {
        data: T;
        code: number;
    }

    interface ModelInterface {
        createdBy?: string;
        updatedBy?: string;
        createdTime?: string;
        updatedTime?: string;
        id?: number | null | string;
    }
    interface loginParams {
        username: string;
        password: string;
        grantType: string;
        accountType: string;
        deviceId?: string;
        merchantCode: string;
    }
    interface loginResult {
        access_token: string;
        refresh_token: string;
        first_time: boolean;
        '2FA_flag': boolean;
        token_type: string;
        expires_in: number;
    }

    interface uploadFileResult {
        contentType: string;
        createBy: string;
        createTime: string;
        id: string;
        isImg: boolean;
        name: string;
        path: string;
        size: number;
        source: string;
        updateBy: string;
        updateTime: string;
        url: string;
    }

    interface ResetPasswordParams {
        id?: number;
        oldPassword?: string;
        newPassword?: string;
        confirmPassword?: string;
    }

    interface advertisementParams {
        pageNum: number;
        pageSize: number;
        merchantId: number | string;
        carouselCategory: number;
        carouselAreaId: number | string;
        carouselName: string;
        timeLimitType: number | string;
        isRedirect: number | string;
        redirectTypeId: number | string;
        status: boolean | string;
        createdBy: string;
        updatedBy: string;
    }

    interface roleResult {
        code: string;
        createBy: string;
        createTime: string;
        id: number;
        roleName: string;
        remarks: string;
        updatedBy: string;
        updateTime: string;
        userId: number;
        loading?: boolean;
        menuIds?: number[];
        dataScope: string;
    }

    interface roleResultParams {
        name: string | null;
        idType: number | string;
        pageNum?: number;
        pageSize?: number;
    }

    interface saveRoleParams {
        menuIds: number[];
        dataScope: string;
        roleName: string;
        remarks: string;
    }

    interface menuResult {
        id: number;
        createdTime: string;
        updatedTime: string;
        createdBy: null | string;
        updatedBy: null | string;
        name: string;
        parentId: number;
        sort: number;
        url: string;
        authorizationId: string;
        menuType: string;
        visible: boolean;
        isEnabled: boolean;
        iconurl: string;
        subMenus: menuResult;
        roleId: number;
        menuIds: [];
        modeltype?: number;
    }
    interface menuParams {
        name: string;
        type: string | number;
        isEnabled: string | number;
        platformType: number;
    }

    interface menusgrantedParams {
        menuIds: number[];
        platformType: number;
        roleId: number;
    }

    interface menuSaveOrUpdateParams {
        name: string;
        parentId: number;
        sort: number | null;
        url: string;
        authorizationId: string;
        menuType: string;
        visible: boolean;
        isEnabled: boolean;
        iconurl: string;
        id?: number | null;
    }
    interface UsersListParams {
        pageNum: number;
        pageSize: number;
        roleId: number | null;
        status: string | number;
        userName: string;
        creationTimeFrom: string;
        creationTimeTo: string;
    }

    interface saveUserParams {
        userName: string;
        password: string;
        confirmPassword?: string;
        remark: string;
        roleId: null | number;
        id?: null | number;
        isEnabled: boolean;
    }

    export interface Role {
        id: number;
        createdTime: string;
        updatedTime: string;
        createdBy: null;
        updatedBy: string;
        code: string;
        name: string;
        roleStatus: boolean;
        userId: number;
        dataScope: string;
        parentId: null | string;
        remarks: null | string;
        menuIds: null | string;
    }

    interface MerchantAdminListParams {
        limit: number;
        page: number;
        merchantId: number | null;
        status: number | string;
        userName: string;
        creationTimeFrom: string;
        creationTimeTo: string;
    }

    interface saveMerchantAdminParams {
        id?: number | null;
        userName: string;
        password: string;
        confirmPassword: string;
        merchantId: null | number;
        status: number;
        remark: string;
    }

    interface MerchantAdminListResult {
        id: number;
        createdTime: string;
        updatedTime: string;
        createdBy: null | string;
        updatedBy: null | string;
        userName: null | string;
        password: string;
        mobile: string;
        status: boolean;
        type: string;
        openId: null | string;
        remark: null | string;
        userType: number;
        roleId: string;
        roles: Role[];
        oldPassword: null | string;
        newPassword: null | string;
        permissions: null;
        twoWayAuthFlag: boolean;
        firstTime: boolean;
        secretKey: null | string;
        validationCode: number;
        scratchCodes: null | number;
        merchantId: number;
        merchant: merchantListRes;
    }

    export interface Role {
        id: number;
        createdTime: string;
        updatedTime: string;
        createdBy: null;
        updatedBy: string;
        code: string;
        name: string;
        roleStatus: boolean;
        userId: number;
        dataScope: string;
        parentId: null | string;
        remarks: null | string;
        menuIds: null | string;
    }
    interface UsersListResult {
        id: number;
        createdTime: string;
        updatedTime: string;
        createdBy: null | string;
        updatedBy: null | string;
        userName: null | string;
        password: string;
        mobile: string;
        isEnabled: boolean;
        type: string;
        openId: null | string;
        remark: null | string;
        userType: number;
        roleId: string;
        roles: Role[];
        oldPassword: null | string;
        newPassword: null | string;
        permissions: null;
        twoWayAuthFlag: boolean;
        firstTime: boolean;
        secretKey: null | string;
        validationCode: number;
        scratchCodes: null | number;
        twoFaEnabled: boolean;
        loading?: boolean;
    }
    interface ipParams {
        pageNum: number;
        pageSize: number;
        updatedBy?: string;
        filterName?: string;
        filterType?: number;
        startTime: string;
        endTime: string;
        operatorName?: string;
    }

    interface ipBlacklistResult {
        id: number;
        createdTime: string;
        updatedTime: string;
        updatedBy: string;
        createdBy: string;
        ip: string;
        remark: string;
        status: number;
    }
    interface saveIPParams {
        ip: string;
        remark?: string;
        id?: number | null;
    }
    interface sysLanguageListParams {
        pageNum?: number;
        pageSize?: number;
        languageName?: string;
    }

    interface languageListVos {
        createdBy: string;
        createdTime: string;
        id: number;
        isEnabled: null;
        langId: number;
        languageCode: string;
        languageIcon: null;
        languageName: string;
        merchantId: number;
        remarks: null;
        updatedBy: string;
        updatedTime: string;
    }
    interface sysLanguageListRes extends ModelInterface {
        languageListVos: languageListVos[];
        merchantCode: string;
        merchantId: number;
        merchantName: string;
        remarks: string;
    }
    interface saveSysLanguageParams {
        id?: number | null;
        languageCode?: string;
        languageName: string;
        languageIcon: string;
        languageStatus?: number;
    }

    interface currencyListParams {
        pageNum?: number;
        pageSize?: number;
        currencyName?: string;
    }

    interface allCurrenciesRes {
        id: number;
        createdTime: string;
        updatedTime: string;
        createdBy: string;
        updatedBy: string;
        currencyName: string;
        currencyCode: string;
        currencyIcon: string;
        loading?: boolean;
    }
    interface saveCurrencyParams {
        id?: number | null;
        currencyName: string;
        currencyCode: string;
        remarks: string;
    }

    interface loginLogParams {
        pageNum?: number;
        pageSize?: number;
        userName?: string;
        ipAddress?: string;
        loginStartDate: string;
        loginEndDate: string;
    }
    interface loginLogResult {
        userId: string;
        userName: string;
        deviceNumber: string;
        ipAddress: string;
        ipLocation: string;
        loginTime: string;
    }

    interface operationLogParams {
        pageNum?: number;
        pageSize?: number;
        userId?: string;
        operationStartDate?: string;
        operationEndDate?: string;
        operationPage?: string | null;
        operationIP?: string | null;
        type?: number;
    }
    interface operationLogResult {
        userId: string;
        userName: string;
        operationPageCode: string;
        operationPageName: string;
        operated: string;
        createdTime: string;
        operationBefore: string;
        operationAfter: string;
        remark: string;
        operationType: number;
    }

    interface verificationCodeParams {
        pageNum?: number;
        pageSize?: number;
        phoneNumber?: string;
        codeStartDate: string;
        codeEndDate: string;
    }

    interface verificationCodeResult {
        channelName: string;
        phoneNumber: string;
        content: string | number;
        sendTime: string;
    }

    interface changePasswordParams {
        oldPassword: string;
        newPassword: string;
        confirmPassword: string;
    }

    interface towFAStatusParams {
        userId: number;
        status: number;
    }

    interface languageListVos {
        langId: number;
        languageName: string;
    }

    interface saveLanguageMappingParams {
        merchantId: number | null;
        remarks: string;
        langId: number[];
    }

    interface currencyListVos {
        currencyId: number;
        currencyName: string;
    }

    interface saveCurrencyMappingParams {
        merchantId: number | null;
        currencyId: number | null;
    }

    interface merchantNameAndCodeRes {
        id: number;
        merchantCode: string;
        merchantName: string;
    }

    interface merchantListRes {
        [x: string]: any;
        id: number;
        merchantCode: string;
        merchantName: string;
        agentMode: number;
        status?: boolean;
        createdTime?: string;
        updatedTime?: string;
        createdBy?: string;
        applicationNotes?: string;
        loading?: boolean;
        languageList: { languageCode: string; languageName: string; id: number }[];
        currencyList: { currencyCode: string; currencyName: string; id: number }[];
        activityList: { activityName: string; id: number }[];
    }

    interface merchantListParams {
        status: string | null;
        creationTimeFrom: string;
        creationTimeTo: string;
        searchInput: string;
        searchType: number;
        page: number;
        limit: number;
    }

    interface merchantStatusParams {
        merchantId: number;
        isEnabled: boolean | number;
    }

    interface saveMerchantParams {
        merchantCode?: string;
        merchantName: string;
        applicationNotes: string;
        agentMode: number | null;
        registrationSms: number;
        currency?: number | null;
        languages: number[];
        activities: number[];
        status?: boolean;
        gameVenues?: number[];
        onlineTopUp?: number[];
        onlineWithdrawal?: number[];
        currencyList?: number[];
        id?: number;
    }

    interface addMerchantRes {
        id: number;
    }

    interface findSysMultipleLanguageListParams {
        pageNum?: number;
        pageSize?: number;
        description?: string;
        languageCode?: string | null;
        languageName?: string;
        type: number;
        itemCode?: number;
    }

    interface addSysMultipleLanguageParams {
        languageCode: string;
        languageName?: string;
        description: string;
        type: number;
    }

    interface generalControlWalletParams {
        pageNum?: number;
        pageSize?: number;
        walletName: string;
        nameFlag?: number | null;
    }

    interface generalControlWalletResult {
        id: number;
        walletNameCn: string;
        walletNameEn: string;
        walletStatus: number | null;
        walletSort: number;
        walletImgPc: string;
        walletImgApp: string;
        updatedTime: string;
        updatedBy: string;
    }

    interface saveGeneralControlWalletParams {
        id?: number | null;
        walletNameCn: string;
        walletNameEn: string;
        walletStatus: number | null;
        controlStatus: number | null;
        walletSort: number | null;
        walletImgPc: string;
        walletImgApp: string;
    }

    interface merchantDetailsRes {
        agentMode: number;
        applicationNotes: string;
        creationTime: string;
        currency: string;
        currencyList: currencyListVos[];
        gameVenues: Number[];
        languageList: languageListVos[];
        merchantCode: string;
        merchantName: string;
        registrationSms: true;
        smsChannel: string;
        status: Boolean;
        updationTime: string;
        onlineTopUp: onlineTopUpRes[];
        onlineWithdrawal: onlineWithdrawalRes[];
    }

    interface onlineTopUpRes {
        createdBy: string;
        createdTime: string;
        id: number;
        remarks: string;
        status: boolean;
        topUpName: string;
        updatedBy: string;
        updatedTime: string;
    }
    interface onlineWithdrawalRes {
        createdBy: string;
        createdTime: string;
        id: number;
        remarks: string;
        status: boolean;
        withdrawalsName: string;
        updatedBy: string;
        updatedTime: string;
    }
    interface saveEventActivityParams {
        activityName: string;
        remarks: string;
    }
    interface listEventActivityRes {
        activityName: string;
        createdBy: string;
        createdTime: string;
        id: number;
        remarks: string;
        status: boolean;
        updatedTime: string;
        activityId: number;
    }
    interface listActivityConfigRes {
        createdBy: string;
        createdTime: string;
        id: number;
        merchantId: number;
        merchantName: string;
        remarks: string;
        updatedBy: string;
        updatedTime: string;
        activityList: listEventActivityRes[];
    }

    interface saveActivityParams {
        merchantId: number | null;
        activityId: number[];
        remarks: string;
    }

    interface countMerchantMemberRes {
        totalMember: number;
        totalMerchant: number;
    }

    export interface MerchantCompleteDataRes {
        id: number;
        createdTime: Date;
        updatedTime: Date;
        createdBy: null;
        updatedBy: null;
        merchantName: string;
        merchantCode: string;
        status: boolean;
        currency: null;
        agentMode: number;
        applicationNotes: string;
        registrationSms: boolean;
        languageList: LanguageListRes[];
        currencyList: CurrencyListRes[];
        gameVenues: any[];
        games: GameRes[];
        smsChannel: any[];
        onlineTopUp: any[];
        onlineWithdrawal: any[];
        activities: ActivityRes[];
    }

    export interface ActivityRes {
        id: number;
        activityName: string;
        status: boolean;
        remarks: string;
    }

    export interface CurrencyListRes {
        id: number;
        currencyCode: string;
        currencyName: string;
        symbol: string;
    }

    export interface TopUpListRes {
        createdBy: string;
        createdTime: null;
        id: number;
        remarks: null;
        status: boolean;
        topUpName: string;
        updatedBy: string;
        updatedTime: null;
    }
    export interface WithdrawalsListRes {
        createdBy: string;
        createdTime: null;
        id: number;
        remarks: null;
        status: boolean;
        withdrawalsName: string;
        updatedBy: string;
        updatedTime: null;
    }

    export interface GameRes {
        gameNameCn: string;
        gameNameEn: string;
        gameCode: string;
        gameVenueId: number;
        id: number;
    }

    export interface LanguageListRes {
        id: number;
        languageCode: string;
        languageName: string;
    }

    interface saveSMSChannelParams {
        id?: number | null;
        name: string;
        encodingCode: string;
        status: number;
        description: string;
    }

    interface smsChannelManagementParams {
        smsChannelName: string;
        pageNum: number;
        pageSize: number;
    }

    interface smsChannelManagementRes {
        name: string;
        encodingCode: string;
        status: boolean;
        description: string;
        id?: number;
    }

    interface smsChannelListRes {
        createdBy: string;
        createdTime: string;
        description: string;
        encodingCode: string;
        id: number;
        name: string;
        isEnabled: number | boolean;
        updatedBy: null;
        updatedTime: string;
        loading?: boolean;
    }

    interface smsChannelManagementParams {
        smsChannelName: string;
        pageNum: number;
        pageSize: number;
    }
    interface payerParams {
        payerName: string | null;
        payerCode: string | null;
        businessType: number | null;
        status: number | string;
    }
    interface findAllPayerRes extends ModelInterface {
        payerName: string;
        payerCode: string;
        orderAddress: string;
        inquiryAddress: string;
        synchronizationAddress: string;
        paymentOrderAddress: string;
        paymentOrderInquiryAddress: string;
        paymentConfirmationAddress: string;
        paymentCounterCheckAddress: string;
        complaintInquiryAddress: string;
        complaintRequestAddress: string;
        complaintCallbackAddress: string;
        complaintCancellationAddress: string;
        balanceInquiryAddress: string;
        payerDomainName: string;
        status: boolean;
        remark: string;
        loading?: boolean;
        bankConfig?: bankConfig[];
    }
    interface statusParams {
        id: number;
        status: number;
    }
    interface queryGameVenueListRes extends ModelInterface {
        gameVenueNameCn: string;
        gameVenueNameEn: string;
        sort: number;
        walletId: number;
        gameCategoryId: number;
        gameCategoryCn: string;
        gameCategoryEn: string;
        status: number;
        gameImgPc: string;
        gameImgApp: string;
        gameRebate: number;
        rate: number;
    }
    interface payerNameAndCodeRes {
        id: number;
        payerCode: string;
        payerName: string;
        payerNamevalue?: string;
        payerCodevalue?: string;
    }
    interface bankConfig extends ModelInterface {
        id?: number;
        bankName: string;
        bankCode: string;
        paymentProviderId?: string;
        status?: false;
    }
    interface saveUpdatePayerParams extends ModelInterface {
        payerName: string;
        payerCode: string;
        orderAddress?: string;
        inquiryAddress?: string;
        synchronizationAddress?: string;
        paymentOrderAddress?: string;
        paymentOrderInquiryAddress?: string;
        paymentConfirmationAddress?: string;
        paymentCounterCheckAddress?: string;
        complaintInquiryAddress?: string;
        complaintRequestAddress?: string;
        complaintCallbackAddress?: string;
        complaintCancellationAddress?: string;
        balanceInquiryAddress?: string;
        payerDomainName?: string;
        status?: number;
        remark: string;
        bankConfig?: bankConfig[];
    }

    interface GameVenueMerchant extends ModelInterface {
        merchantCode?: string;
        gameVenueId?: string;
        gameVenueNameCn?: string;
        gameVenueNameEn?: string;
        merchantName?: string;
        rate?: number;
        // completed?: boolean;
        isEditing?: boolean;
    }

    interface MerchantConfiguration extends ModelInterface {
        gameVenueManagementId?: string;
        gameVenueMerchantList: GameVenueMerchant[];
        merchantCode?: string;
        merchantName?: string;
        rate?: number;
    }
    interface MerchantConfigurationListRes {
        count: number;
        code: number;
        data: MerchantConfiguration[];
    }
    interface GameVenue extends ModelInterface {
        merchantCode?: string;
        gameVenueName?: string;
        gameVenueNameCn?: string;
        gameVenueNameEn?: string;
        sort?: number | null;
        walletId?: string;
        walletName?: string;
        gameCategoryId?: number | null;
        gameCategoryCn?: string;
        gameCategoryEn?: string;
        isEnabled?: number;
        gameVenueId?: number;
        merchantStatus?: number;
        gameImgApp?: string;
        gameImgPc?: string;
        gameImgAppFile?: File;
        gameImgPcFile?: File;
        gameRebate?: number;
        rate?: number;
        gameMode?: number | string;
    }

    interface Game extends ModelInterface {
        cashBackRatio: number;
        cashBackRatioStatus: number;
        categoryId: string;
        categoryName: string;
        gameCode: string;
        gameEnable: number;
        gameIconApp: string;
        gameIconPc: string;
        gameNameCn: string;
        gameNameEn: string;
        gameSort: number;
        gameVenueId: number;
        gameVenueName: string;
        id: number;
        kkOwnStatus: number;
        merchantStatus: number;
        loading?: boolean;
    }

    interface GameCategory extends ModelInterface {
        sort?: number;
        categoryName?: string;
        categoryNameCn?: string;
        categoryNameEn?: string;
        categorySort?: number;
        categoryEnable?: number;
        isEditing?: boolean;
        loading?: boolean;
    }

    interface GameVenueWallet extends ModelInterface {
        walletNameZh?: string;
        walletNameEn?: string;
        status?: number;
        sort?: number;
        pcGameIconsUrl?: string;
        mobileterminalGameIconsUrl?: string;
    }

    interface FindAllPaymentChannelRes extends ModelInterface {
        merchantId: number;
        remark: string;
        topUps: onlineTopUpRes[];
        withdrawals: WithdrawalsListRes[];
        topUpId: number[];
        withdrawlId: number[];
    }

    interface saveUpdatePaymentChannelParams extends ModelInterface {
        merchantId: number | null;
        topUpId: number[];
        withdrawlId: number[];
        remark: string;
    }

    interface smsChannelConfigRes extends ModelInterface {
        merchantCode: string;
        merchantName: string;
        merchantId: number;
        id: number;
        smsChannelConfig: smsChannelManagementRes[];
    }

    interface saveSmsChannelConfigParams {
        id?: number | null;
        merchantId: number | null;
        smsChannelId: number | null;
        description: string;
    }

    interface CommonSearchParams {
        pageNum: number;
        pageSize: number;
        startTime?: string;
        endTime?: string;
    }

    interface BankSearchParams extends CommonSearchParams {
        bankName?: string;
        bankCardnumber?: string;
        cardholdersName?: string;
        purpose?: number | string;
    }

    interface Bank extends ModelInterface {
        bankName?: string;
        bankId?: number | string;
        bankIcon?: string;
        bankRemarks?: string;
        isEnabled: number | boolean;
        cardholdersName?: string;
        bankCardnumber?: string;
        sort?: number;
        singleMinPayout?: number;
        singleMaxPayout?: number;
        singleMinReceive?: number;
        singleMaxReceive?: number;
        maxMonthlyDeposit?: number;
        paymentWarningAmount?: number;
        purpose?: number;
        currentPaymentAmount?: number;
        remainingAvailableCredit?: number;
        remarks?: string;
    }

    interface PayerSearchParams extends CommonSearchParams {
        pageNum: number;
        pageSize: number;
        providerId: number | string;
        payerCode: string;
        depositStatus: boolean | string;
        withdrawalStatus: boolean | string;
    }

    interface Payer {
        id: number;
        merchantId: number;
        payerCode: string;
        payerName: string;
        paymentType: number;
        orderSort: number;
        isEnabled: true;
        depositStatus: true;
        withdrawalStatus: true;
        remark: string;
        createdTime: string;
        updatedTime: string;
        createdBy: string;
        updatedBy: string;
    }

    interface DepositTabSearchParams extends CommonSearchParams {
        pageSignature?: string;
    }

    interface DepositTab extends ModelInterface {
        pageSignature?: string;
        pictures?: string;
        sort?: number;
        status?: number | boolean;
        lastOperationTime?: string;
        lastOperation?: string;
    }
    interface withdrawChannelParams {
        pageNum: number;
        pageSize: number;
        isEnabled: string;
        currencyId: string;
        payerName: string;
    }

    interface depositChannelParams {
        pageNum: number;
        pageSize: number;
        isEnabled: string; //是否启用 1是 number否
        channelCode: string; //通道编码
        channelName: string; //通道名称
        currencyId: string; //支持币种
        payerName: string; //支付厂商
        bizTypeCode: string; //支付类型(支付商所支持的业务类型)
    }

    interface PaymentType {
        id?: undefined | number;
        currencyId: number | undefined; //币种id
        providerId: number | undefined | null; //支付商id
        bizTypeCode?: number | undefined | null; //存款类型-支付商所支持的业务类型(如银行卡/虚拟币/微信/支付宝等)
        channelName: string; //通道名称
        orderSort: number | undefined; //排序值
        isEnabled: number; // 通道状态 -是否启用 1是 number否
        singleMinAmount: number; //单笔限额 - 下限
        singleMaxAmount: number; //单笔限额 -上限
        remark: string; //备注
    }

    interface saveTemplateParams {
        id?: number;
        activeTemplateType: number;
        activityName: string;
        mainTitleCn: string;
        detailUrl: string;
        showDevices?: number;
        targetType: number;
        periodType: number;
        showDateTimeStart: Record<string, unknown>;
        showDateTimeEnd?: Record<string, unknown>;
        activityTimeStart: Record<string, unknown>;
        activityTimeEnd?: Record<string, unknown>;
        activityPlatform?: number;
        activityApi?: string;
        vipLevel: number;
        incentiveMethods: number;
        incentives: {
            vipLevel?: Record<string, unknown>;

            amount?: number;

            entryFee?: number;

            ratio?: number;

            magnification?: number;
        }[];

        appMainPic: string;

        appListPic: string;

        pcMainPic: string;

        pcListPic: string;

        activeDetail: string;

        fileUrl?: string;
    }

    interface DisbursementSearchParams extends CommonSearchParams {
        accountType?: number;
        userAccount?: string;
        orderId?: number | null;
        searchTimeType?: number;
        createStartDate?: string;
        createEndDate?: string;
        operatedBy?: string;
        auditedBy?: string;
        status?: number | string;
    }

    interface Disbursement extends ModelInterface {
        account?: string;
        phoneNumber?: number;
        cardNumber?: string;
        accountName?: string;
        bankName?: string;
        orderNumber?: string;
        withdrawalAmount?: number;
        actualAmount?: number;
        commission?: number;
        orderCreated?: string;
        status?: number;
        auditedBy?: string;
        auditedAt?: string;
        operatedBy?: string;
        remark?: string;
        payoutedAt?: string;
    }

    interface Fund extends ModelInterface {
        account?: string;
        name?: string;
        vipLevel?: string;
        balance?: number | null;
        adjustmentType?: number | null;
        adjustedAmount?: number | null;
        codingMultiplier?: number | null;
        reason?: string;
        attachment?: string;
        activityId?: string;
        demandFlow?: number | null;
        orderNumber?: string;
        withdrawalAmount?: number;
        auditStatus?: number;
        auditedBy?: string;
        auditedTime?: string;
        firstAuditedBy?: string;
        secondAuditedBy?: string;
        firstAuditedTime?: string;
        secondAuditedTime?: string;
        lockedBy?: string;
        lockedStatus?: number | string;
        orderStatus?: number | string;
        withdrawalFee?: number;
        isFirstWithdrawal?: boolean;
        disbursementChannel?: string;
    }

    interface FundSearchParams extends CommonSearchParams {
        orderNumber?: string;
        lockedStatus?: number | string;
        auditedBy?: string;
        auditInstance?: number;
        memberAccount?: string;
        orderStatus?: number | string;
    }

    interface MemberRegistration extends ModelInterface {
        registeredTime?: string;
        lastLoginTime?: string;
        lastBettingTime?: string;
        registerDevice?: string;
        registerIp?: string;
        registerDeviceNo?: string;
        registerDomain?: string;
        registerFoundation?: string;
    }

    interface MemberAccount extends ModelInterface {
        memberAccount?: string;
        memberName?: string;
        accountStatus?: string;
        vipLevel?: string;
        remark?: string;
        numOfConnectedBankCard?: number;
        depositAmount?: number;
        depositCount?: number;
        withdrawalAmount?: number;
        withdrawalCount?: number;
        differenceAmount?: number;
    }

    interface RecentFund extends ModelInterface {
        lastWithdrawalTime?: string;
        lastWithdrawalAmount?: number;
        currentAmount?: number;
        lastWithdrawalMethod?: string;
    }
    interface AbonormalOrderRes extends ModelInterface {
        auditDate: string;
        auditId: number;
        auditName: string;
        auditStatus: number;
        betNo: string;
        changeAfterAmount: number;
        changeAmount: number;
        changeBeforeAmount: number;
        changeDate: string;
        fromWalletId: number;
        fromWalletName: number;
        gameId: number;
        gameName: string;
        memberId: number;
        memberName: number;
        memberPhone: string;
        merchantId: number;
        merchantName: number;
        recordRemark: string;
        toWalletId: number;
        toWalletName: string;
        venueId: number;
        venueName: string;
    }

    interface AbonormalOrderParams {
        pageNum?: number;
        pageSize?: number;
        currencyName?: string;
        memberName: string;
        memberPhone: string;
        auditStatus: number | string;
        dateStart: string;
        dateEnd: string;
    }

    interface updateAuditOrderByIdParams {
        id: number | null;
        auditStatus: number;
        recordRemark?: string;
    }
    interface betRecords extends ModelInterface {
        betAmount: number;
        betContent: string;
        betDate: string;
        betNo: string;
        betOrderStatus: number;
        effectiveBetAmount: number;
        gameBetStatisticsVo: null;
        gameCategoryId: number;
        gameId: number;
        gameName: string;
        lossWinAmount: number;
        memberId: number;
        memberIdThird: number;
        memberName: string;
        memberNameThird: null;
        memberPhone: null;
        merchantCode: null;
        merchantId: number;
        merchantName: null;
        settleDate: string;
        venueId: number;
        venueName: string;
    }
    interface betRecordParams {
        betNo: string;
        betOrderStatus: number | string;
        gameId: number | null;
        memberName: string;
        memberNameThird: string;
        orderField: string;
        orderType: number | null;
        pageNum: number;
        pageSize: number;
        searchDateType: number | string | null;
        venueId: number | null;
    }

    interface MerchantVipManagementLanguages {}
    interface userDeviceLogParams {
        status: string | null;
        creationTimeFrom: string;
        creationTimeTo: string;
        deviceModel: string;
        loginIp: string;
        pageSize: number;
        pageNum: number;
    }

    interface userDeviceLogRes extends ModelInterface {
        deviceId: string;
        deviceModel: string;
        deviceVersion: string;
        loginIp: string;
        merchantCode: string;
        merchantId: number;
        remark: string | null;
        vendorName: string;
        loading?: boolean;
    }
    interface addressBookRes {
        id: number;
        merchantId: number;
        mobileNumber: string;
        contactName: string;
        deviceId: string;
    }

    interface carouselAreaRes extends ModelInterface {
        areaName: string;
        remark: string;
        status: boolean;
    }
    interface redirectListRes extends ModelInterface {
        redirectBaseUrl: string;
        redirectTypeName: string;
        remark: string;
        status: boolean;
    }

    interface advertisementRes extends ModelInterface {
        addedTime: string;
        createdTime: string;
        updatedTime: string;
        carouselAreaId: number;
        carouselCategory: number;
        carouselImagePath: string;
        carouselName: string;
        isDeleted: boolean;
        isRedirect: boolean;
        merchantCode: string;
        merchantId: number;
        redirectTypeId: number;
        redirectUrl: string;
        remark: string;
        removedTime: string;
        status: boolean;
        timeLimitType: number;
        loading?: boolean;
    }
    interface saveUpdateadvertisementParans {
        id?: number | null;
        carouselName: string;
        carouselAreaId: number | null;
        timeLimitType: number;
        addedTime: string;
        removedTime: string;
        isRedirect: boolean;
        redirectTypeId: number;
        redirectUrl: string | null | number;
        carouselImagePath: string;
        status: number;
        carouselCategory: number;
        imageInfos: any[];
    }

    interface customerServiceRes extends ModelInterface {
        isDeleted: boolean;
        logo: string;
        merchantCode: string;
        merchantId: number;
        remark: string;
        serviceAccount: string;
        serviceLink: string;
        serviceName: string;
        isEnabled: boolean | string;
        loading?: boolean;
    }
    interface customerServiceParams {
        pageSize?: number;
        pageNum?: number;
        serviceName: string;
        serviceLink: string;
        isEnabled: boolean | string;
        serviceAccount?: string;
        logo?: string;
        id?: number | null;
    }
    interface PlatformSettingRes extends ModelInterface {
        merchantId: number;
        merchantCode: string;
        domainName: string;
        logoPath: string;
        siteAddressPc: string;
        siteAddressH5: string;
        apkAddressIos: string;
        apkAddressAndroid: string;
        maxSupportedBankCard: number;
        isRegistrationAllowed: boolean;
        registrationMaxNumberAllowed: number;
        subordinatesMaxNumber: number;
        bankAccountVerificationSwitch: boolean;
        applicationMaintenanceSwitch: boolean;
        rechargedVoucherSwitch: boolean;
        ipWhitelistConfigurationSwitch: boolean;
        thirdPartyPaymentSwitch: boolean;
        accountSwitch: boolean;
        passwordSwitch: boolean;
        verificationCodeSwitch: boolean;
        accountLoginActive: boolean;
        accountLoginType: string;
        mobileLoginActive: boolean;
        mobileLoginType: string;
        socialAccountLoginActive: boolean;
        socialAccountMasterIds: number;
        googleAuthenticationSwitch: boolean;
        remark: string;
        agentConfig: AgentConfigRes;
        gameVenueRebate: null;
    }

    export interface AgentConfigRes extends ModelInterface {
        rechargeMinAmount: number;
        rechargeMaxAmount: number;
        withdrawalFeeType: number;
        withdrawalFeeRate: number;
        withdrawalMinAmount: number;
        withdrawalMaxAmount: number;
        turnoverMagnificationName: number;
        turnoverResetSettingValue: number;
        turnoverMagnificationValue: number;
        agentRebateName: number;
        agentRebateLevel1: number;
        agentRebateLevel2: number;
        agentRebateLevel3: number;
        agentGenerationSwitch: boolean;
        remark: string;
    }
    interface activityStatsParams {
        pageNum: number;
        pageSize: number;
        startDate: string;
        endDate: string;
        activeType?: number;
    }
    interface activityStatsRes {
        award: string;
        date: string;
        quorum: string;
    }
    interface WheelofFortuneStatsRes {
        date: string;
        freeRotorAwardAmount: string;
        freeRotorNum: number;
        freeRotorPeopleNum: number;
        freeVipAmount: number;
        lotteryNum: number;
        lotteryPeopleNum: number;
        superRotorAwardAmount: number;
        superRotorSpendAmount: number;
        superVipAmount: number;
        supperRotorNum: number;
        supperRotorPeopleNum: number;
    }

    interface activityRecordsParams {
        pageNum: number;
        pageSize: number;
        activeType: number;
        memberAccount: string;
        awardMatter?: string;
        startDate: string;
        endDate: string;
    }

    interface activityRecordsRes {
        award: string;
        date: string;
        quorum: string;
    }

    interface activityListResult {
        activeId: number;
        activeName: string;
        activeType: number;
        activityTimeEnd: string;
        activityTimeStart: string;
        lastOperation: string;
        lastOperationDate: string;
        mainTitle: string;
        periodType: number;
        status: number | boolean;
        target: number;
        loading?: boolean;
    }

    interface getVipManageconfigParams {
        degradeDuePeriod: number;
        dailyRewardMultiplier: number;
        upgradeRewardMultiplier: number;
        displayToggle: number;
    }

    interface configurations {
        dailyRewards: number;
        dailyRewardsVisibility: number;
        depositsPromotion: number;
        depositsPromotionVisibility: number;
        flowRelegation: number;
        flowRelegationVisibility: number;
        id: number;
        promotionRewards: number;
        promotionRewardsVisibility: number;
        turnoverPromotion: number;
        turnoverPromotionVisibility: number;
        vipLevelName: string;
        loading1: boolean;
        loading2: boolean;
        loading3: boolean;
        loading4: boolean;
        loading5: boolean;
    }

    interface getVipManageconfigRes {
        displayToggle: number;
        rules: never[];
        configurations: configurations[];
        degradeDuePeriod: number;
        dailyRewardMultiplier: number;
        upgradeRewardMultiplier: number;
    }
    interface merchantAnnouncementConfigParams extends CommonSearchParams {
        title: string;
        isEnabled: string;
    }
    interface merchantAnnouncementConfigSaveParams {
        detailsList: DetailsItem[];
        recipientType: number;
        sort: number;
        isEnabled: number;
        id?: number | null;
    }

    interface merchantAnnouncementConfigRes extends ModelInterface {
        content: string;
        createdBy: string;
        createdTime: string;
        id: number;
        isEnabled: number;
        languageCode: string;
        merchantId: number;
        title: string;
        updatedBy: string;
        updatedTime: string;
    }
    interface DetailsItem {
        id?: number;
        languageCode: string;
        title: string;
        content: string;
    }

    interface languageListType {
        content: string;
        languageCode: string;
        languageIcon: string;
        languageId: number;
        languageName: string;
        merchantCode: string;
        merchantId: number;
        merchantName: string;
        status: number;
        isRequired: boolean;
    }

    interface UpdateConfigurationParams {}

    interface vipManagementConfigPutRes {}

    interface activityListParams {
        pageNum: number;
        pageSize: number;
        activeName: string;
        activeType: number | string;
        mainTitle: string;
        status: number | string;
        lastOperation: string;
        periodType: number | string;
    }

    interface OnlineWithdrawalAccountManagementParams {
        pageNum: number;
        pageSize: number;
        address: string;
        protocol: string;
        latestOperator: string;
        agentName: string;
        accountType: string;
        status: string;
    }

    interface OnlineWithdrawalAccountManagementRes {}

    interface memberListParams {
        pageNum: number;
        pageSize: number;
        memberAccount: string;
        registrationDateStart: string;
        registrationDateEnd: string;
        memberStatus: string;
        vipLevel: string;
        recommender: string;
        merchantId?: string;
    }

    interface memberListRes {
        memberId: number;
        memberAccount: string;
        basicAgentId: number;
        basicAgent: string;
        referrer: string;
        vipLevel: string;
        phoneNumber: string;
        phoneCode: string;
        centerBalance: number;
        withdrawAmount: string;
        pendingCashbackAmount: number;
        remainingTurnovers: string;
        registerDate: string;
        status: number;
    }

    interface memberGameWalletRes {
        gameName: string;
        walletId: number;
    }
    interface OnlineWithdrawalAccountManagementRes extends ModelInterface {
        accountType: string;
        agentId: number;
        bankAliasName: string;
        bindingStatus: true;
        huionePayId: string;
        orderId: string;
        protocol: string;
        status: number;
        userName: string;
        withdrawalRemark: string;
        loading?: boolean;
    }
    interface UpdateFinanciaOfflineDisbursementParams {
        id?: number | null;
        status?: number;
        bindingStatus?: number;
        withdrawalRemark?: string;
    }

    interface GetAllAgentOverflowAuditListingParams {
        pageNum?: number;
        pageSize?: number;
        agentAccountName?: string;
        state: number | string;
        requestTimeFrom?: string;
        requestTimeTo?: string;
    }
    interface GetAllAgentOverflowAuditListingRes extends ModelInterface {
        agentAccName: string;
        agentLevel: number;
        parentAgentId: number;
        commissionRatio: number;
        status: boolean;
        registeredTime: string;
        depositAmount: number;
        quota: number;
        agentHierarchy: number;
        socialAccountType: boolean;
        socialAccount: string;
        state: number;
        reviewer: string;
        reviewTime: string;
        remarks: string;
        orderNumber: string;
        depositAmountWarningRatio: number;
        subordinatePermissions: boolean;
    }
    interface UpdateAgentAuditLogParams {
        id: number | null;
        depositAmount?: number;
        state: number;
        remarks: string;
        subordinatePermissions: number | string;
    }
    interface GetAllQuotaRes extends ModelInterface {
        agentAccName: string;
        agentLevel: number;
        parentAgentId: number;
        depositAmount: number | string;
        commissionRatio: number;
        remainingAmount: number;
        depositAmountWarningRatio: number | string;
        state: number;
        remarks: string;
    }
    interface GetAllQuotaParams {
        pageNum: number;
        pageSize: number;
        agentAccountName?: string;
        applicationPeriodFrom?: string;
        applicationPeriodTo?: string;
    }
    interface FindMerchanAgenttListParams extends CommonSearchParams {
        agentLevel?: number | string;
        merchantId?: number;
        userType?: number | string;
        agentStatus?: number | string;
        agentUserName?: string;
        includeSubordinates?: boolean;
    }
    interface FindMerchanAgenttListRes extends ModelInterface {
        agentAccount: string;
        agentId: number;
        agentType: string;
        baseAgentId: number;
        centralAgentId: number;
        centralAccount: string;
        del: boolean;
        isDel: boolean;
        merchantId: number;
        regionAgentId: number;
        status: boolean;
        subagentCount: number;
        superiorAgentAccount: string;
        superiorAgentId: number;
        teamMemberCount: number;
        twoFaEnabled: true;
        commissionRatioDividedInto: string;
        userId: number;
    }

    interface GetAgentAccountChangesStatementRes extends ModelInterface {
        agentAccount: string;
        agentId: 1number16number;
        agentType: string;
        baseAgentId: number;
        centralAgentId: number;
        del: Boolean;
        isDel: Boolean;
        merchantId: number;
        regionAgentId: number;
        status: false;
        subagentCount: number;
        superiorAgentAccount: string;
        superiorAgentId: number;
        teamMemberCount: number;
        twoFaEnabled: Boolean;
    }
    interface GetAgentAccountChangesStatementParams {
        agentAccount: string;
        accountChangeType: number | null;
        startDate?: string;
        endDate?: string;
        pageNum: number;
        pageSize: number;
    }
    interface baseInfoTypeRes {
        memberId: number;
        agentId: number;
        memberAccount: string;
        registerTime: string;
        status: string;
        registeredIP: string;
        registeredDomain: string;
        agentAttribution: string;
        phoneCode: number;
        phoneNumber: string;
        email: string;
        promotionProgress: string;
        relegationProgress: string;
        vipLevel: string;
    }

    interface fundingInfoTypeRes {
        memberId: number;
        centralBalance: number;
        pendingCashbackAmount: number;
        remainingTurnoverAmount: number;
        withdrawAmount: number;
        walletMap: string[];
    }

    interface memberBankRes {
        id: number;
        bindingTime: string;
        accountOpeningBank: string;
        cardholderName: string;
        cardNumber: string;
        bindStatus: number;
        defaultOption: number;
    }
    interface exceptionOrdersParams {
        pageNum: number;
        pageSize: number;
        memberName: string;
        memberPhone: string;
        betNo: string;
        auditStatus: number;
        dateStart: string;
        dateEnd: string;
    }

    interface exceptionOrdersRes {
        id: number;
        betNo: string;
        memberId: number;
        memberName: string;
        memberPhone: string;
        venueId: number;
        venueName: string;
        gameId: number;
        gameName: string;
        fromWalletId: number;
        fromWalletName: string;
        toWalletId: number;
        toWalletName: string;
        changeBeforeAmount: number;
        changeAmount: number;
        changeAfterAmount: number;
        changeDate: string;
        auditDate: string;
        auditStatus: number;
        auditId: number;
        auditName: string;
        recordRemark: string;
        createdBy: string;
        updatedBy: string;
        createdTime: string;
        updatedTime: string;
        merchantId: number;
        merchantName: string;
    }

    interface memberCheckParams {
        pageNum: number;
        pageSize: number;
        checkValue: string; //反查值
    }
    interface memberCheckResult {
        bankCardNo: string;
        bankName: string;
        cardHolderName: string;
        dataSource: string;
        defaultCardType: string;
        firstUsed: number;
        id: number;
        ip: string;
        ipAddress: string;
        memberAccount: string;
        registerTime: string;
        usedType: string;
    }

    interface memberIpCheckRes {
        id: number;
        memberAccount: string;
        usedType: string;
        dataSource: string;
        registerTime: string;
        firstUsed: number;
        ip: string;
        ipAddress: string;
        cardHolderName: string;
        bankCardNo: string;
        bankName: string;
        defaultCardType: number;
    }
    interface queryFindAllFinancialWithdrawalDisbursementParams {
        pageNum: number;
        pageSize: number;
        userAccount: string;
        orderId: string;
        createStartDate: string;
        createEndDate: string;
        accountType: number | string;
        auditStatus: number | string;
        orderStatus: number | string;
        lockOrderStatus: number | string;
    }

    interface queryFindAllFinancialWithdrawalDisbursementRes {
        createdBy: string;
        updatedBy: string;
        createdTime: string;
        updatedTime: string;
        id: number;
        orderId: string;
        merchantId: number;
        userAccount: string;
        bankName: string;
        bankCardNumber: string;
        userName: string;
        withdrawalAmount: number;
        fee: number;
        actualWithdrawalAmount: number;
        status: number;
        withdrawalRemark: string;
        approveBy: string;
        approveTime: string;
        withdrawalBy: string;
        withdrawalTime: string;
        transactionType: string;
        agentId: number;
        superiorAgent: string;
        cardHolderName: string;
        huionePayId: string;
        protocol: string;
        accountType: string;
        bankAliasName: string;
        bindingStatus: number;
        lockBy: string;
        submitReviewInformation: string;
        clientRemarks: string;
        auditStatus: number;
        orderStatus: number;
        lockStatus: number;
    }
    interface memberBankCardCheckRes {}

    interface SaveAgentRelationshipParams {
        agentAccount: string;
        agentLevel: number;
        superiorAgentId: number | null;
        password: string;
    }
    interface TransferAgentParams {
        transferredId: number | null;
        receiveTransferId: number | null;
        agentType: number | null;
    }
    interface SaveAgentCommissionRateParams {
        venueId: number | null;
        baseAgentId: number | null;
        rebateRatio: number | null;
        gameVenueNameCn?: string;
        gameVenueNameEn?: string;
    }
    interface GetAgentRelationshipDropdownVoRes {
        agentAccount: string;
        agentLevel: string;
        id: number;
    }
    interface AgentCommissionsParams {
        agentAccount: string;
        startDate?: string;
        endDate?: string;
        pageNum: number;
        pageSize: number;
    }
    interface commissionOperationParams {
        id: number | null;
        operationCode: number | null;
        commissionAdjustmentAmount?: number | null;
        finalAmount?: number | null;
    }

    // 响应接口
    export interface AgentCommissionsRes {
        id: number;
        orderNo: string;
        agentAccount: string;
        months: string;
        releaseDate: Record<string, unknown>;
        activeMember: number;
        memberWinning: number;
        providingBenefit: number;
        topUpSucAmount: number;
        withdrawalSucAmount: number;
        actualProfit: number;
        commissionRate: string;
        commissionAmount: number;
        depositAmount: number;
        status: string;
        approvalTime: string;
        operation: Number[];
        agentId: number;
        directAgent: boolean;
    }

    interface GetAllAgentOverflowListingParams {
        pageNum?: number;
        pageSize?: number;
        applicationTimeFrom?: string;
        applicationTimeTo?: string;
        firstTrialCompletionTimeFrom?: string;
        firstTrialCompletionTimeTo?: string;
        agentId?: number | string;
        orderNumber?: string;
        auditLevel?: number | string;
        overflowStatus?: string;
        applicant?: string;
        firstInstancePeople?: string;
        isLocked?: number | string;
        overFlowAccount?: number | string;
    }

    interface agentOverflowAuditRes extends ModelInterface {
        agentOverflowId: number;
        remark: string;
        status: boolean;
    }
    interface GetAllAgentOverflowListingRes extends ModelInterface {
        data?: any;
        agentId: number;
        orderNumber: string;
        overflowAgentId: number;
        applicationTime: Record<string, unknown>;
        firstTrialCompletionTime: Record<string, unknown>;
        requestRemark: string;
        overflowStatus: string;
        promotionalLink: string;
        promotionalLinkSource: string;
        auditLevel: number;
        isLocked: number;
        lockedBy: string;
        agentOverflowAudit: agentOverflowAuditRes[];
        agentOverflowDocuments: {
            documentName: string;
            documentPath: string;
        }[];
    }
    interface AentOverflowLockedRes {}
    interface AgentOverflowLockedParams {
        id: number;
        isLocked: number;
        remark: string;
    }

    interface overflowActionUpdateGarams {
        id: number;
        overflowStatus: number;
        remark: string;
    }
    interface GetBankCardManagementParams {
        pageNum?: number;
        pageSize?: number;
        bankCardNumber?: string;
        bankName?: string;
        agentSuperiorAccount?: string;
        agentName?: string;
        updatedBy?: string;
        agentWithdrawalRejectMin?: number | string;
        agentWithdrawalRejectMax?: number | string;
        agentWithdrawalSuccessMin?: number | string;
        agentWithdrawalSuccessMax?: number | string;
        numberAgentWithdrawalMin?: number | string;
        numberAgentWithdrawalMax?: number | string;
    }

    // 响应接口
    interface GetBankCardManagementRes {
        agentName: string;
        agentSuperiorName: string;
        agentWithdrawalReject: number;
        agentWithdrawalSuccess: number;
        bankCardStatus: number;
        bankName: string;
        bindStatus: number;
        cardNumber: string;
        createdTime: string;
        id: number;
        lastWithdrawalTime: string;
        mostRecentOperator: string;
        totalAmountWithdrawn: number;
        loading?: boolean;
    }

    interface UpdateByBindingStatusParams {
        id?: number | null;
        bankCardStatus?: number;
        bindStatus?: number;
        remarks?: string;
    }

    interface GetDepositListRes {
        id: number;
        orderNumber: string;
        agentAccount: string;
        channelOrderNumber: number;
        rechargeMethods: number;
        rechargeChannels: number;
        rechargeAmount: number;
        applyingDate: Record<string, unknown>;
        accountingDate: Record<string, unknown>;
        rechargeStatus: number;
        sourceTerminal: number;
        syncRequired: boolean;
    }

    interface queryAgentTreeDatasResParams {
        agentId: number;
        agentName: string;
        directAgent: number;
        directMember: number;
        loading: boolean;
        children: [];
    }

    interface queryAgentTreeDatasRes {
        data: queryAgentTreeDatasResParams[];
    }

    interface queryAgentTreeDatasParams {
        agentId: number;
    }
    interface GetDepositListParams {
        memberAccount: string;
        orderNumber: string;
        channelOrderNumber: string;
        rechargeChannels: number | string;
        rechargeStatus: number | string;
        rechargeAmountMin: string;
        rechargeAmountMax: string;
        rechargeMethod: number | string;
        fromDate: string;
        toDate: string;
        pageNum: number;
        pageSize: number;
        timeFrame: number;
        source: number | string;
    }

    interface queryListAgencyPageResult {
        memberId: number;
        memberAccountNumber: string;
        recommender: string;
        level: string;
        betAmount: number;
        teamAmount: number;
        numberOfSubordinateplayers: number;
        rebateLevelOne: number;
        rebateLevelTwo: number;
        rebate: number;
    }

    interface queryListAgencyPageParams {
        pageNum: number;
        pageSize: number;
        memberName: string;
        startTime: string;
        endTime: string;
    }
    interface queryListAgencyPageTotalResult {
        totalBetAmount: number;
        totalTeamAmount: number;
        totalRebate: number;
    }

    interface mobileAgentMerchantParams {
        baseId: number;
        receiveTransferId: number;
    }

    interface activityActiveListsRes {
        activityName: string;
        activityId: number;
    }

    interface depositEditParams {
        id?: number;
        depositType: string;
        displayName: string;
        superscript: string;
        sort: number | undefined;
        depositTabConfigId: number | undefined;
        currencyId: number | undefined;
        currency: string;
        isEnabled: number;
        merchantId: number | undefined;
        currentSysUserId: number | undefined;
        currentSysUserName: string;
    }

    interface depositTypeQueryParams {
        pageNum: number;
        pageSize: number;
        depositTypeId: number | string;
        currencyId: number | string;
        isEnabled: string;
    }

    interface Formula {
        id?: number;
        countCode?: string;
        countName?: string;
        countMethod?: string;
        countType?: string;
        merchantId?: number;
        calculationOrder?: string;
    }

    interface FormulaRes {
        calculationMethodList: Formula[];
        calculationTypeList: Formula[];
        validAmountOptionsList: Formula[];
        formulaFieldMappingVo: Formula[];
        washbackCalculationOptionsList: Formula[];
        vipLevelTurnoverAmountCalculationOptionsList: Formula[];
        renrendaiRebateCalculationOptionsList: Formula[];
        agentRebateAmountCalculationOptionsList: Formula[];
        vipActivityTurnoverCalculationOptionsList: Formula[];
        platformProfitLossSettlementOptionsList: Formula[];
        grossProfitSummary2CalculationOptionsList: Formula[];
        platformRebateAmountCalculationOptionsList: Formula[];
    }

    interface viewLanguageMappingParams {
        pageNum?: number;
        pageSize?: number;
        merchantId?: number | string;
    }

    interface languageListVos {
        langId: number;
        languageName: string;
    }

    interface viewLanguageMappingRes {
        createdBy: string;
        createdTime: string;
        id: number;
        merchantId: number;
        merchantName: string;
        remarks: string;
        updatedBy: string;
        updatedTime: string;
        languageListVos: languageListVos[];
    }

    interface saveLanguageMappingParams {
        merchantId: number | null;
        remarks: string;
        langId: number[];
    }

    interface saveLanguageMappingReqParams {
        merchantId: number | null;
        remarks: string;
        langId: number;
    }

    interface homeReportParams {
        searchStartTime: '';
        searchEndTime: '';
        searchTimeType: number;
        merchantId: number | string;
    }

    interface homePage {
        addMemberCount: number;
        addUnderMemberCount: number;
        activeMemberCount: number;
        activeUnderMemberCount: number;
        rechargeOrderCount: number;
        rechargeOrderAmount: number;
        rechargeUnderOrderCount: number;
        rechargeUnderOrderAmount: number;
        drawOrderCount: number;
        drawOrderAmount: number;
        drawUnderOrderCount: number;
        drawUnderOrderAmount: number;
        betAmount: number;
        betUnderAmount: number;
        memberWinLossAmount: number;
        memberUnderWinLossAmount: number;
        sendGameBetAmount: number;
        sendUnderGameBetAmount: number;
        settleAmount: number;
        grossProfitAmount: number;
        firstRechargeCount: number;
        firstRechargeAmount: number;
        onlineCount: number;
        onlineUnderCount: number;
    }

    interface homeTrend {
        addMemberCountMap: Object;
		betAmountMap: Object;
		platWinLossAmountMap: Object;
		rechargeAmountMap: Object;
    }
}
