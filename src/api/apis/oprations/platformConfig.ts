import makeRequest from '../../request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const getapplicationSetting = makeRequest<Request_API.PlatformSettingRes[]>({
    url: PREFIX + 'application/setting',
    method: 'get',
});

export const postsaveapplicationSetting = (endpoint: string) => {
    return makeRequest<any, any>({
        url: PREFIX + 'application/setting/' + endpoint,
        method: 'post',
    });
};

//不发短信验证国家列表查询 Verify country list without sending SMS
export const notSendPhoneCodeList = makeRequest({
    url: PREFIX + 'country/notSendPhoneCodeList',
    method: 'get',
});

//商户已设置完成不发送短信手机区号 The merchant has set up the mobile phone area code not to send text messages.
export const merchantNotSendPhoneCodeList = makeRequest({
    url: PREFIX + 'country/merchantNotSendPhoneCodeList',
    method: 'get',
});

//保存更新商户不发送短信验证码手机区号 Save and update merchant does not send SMS verification code mobile phone area code
export const saveOrUpdateNotSendPhoneCode = makeRequest({
    url: PREFIX + 'phone/saveOrUpdateNotSendPhoneCode',
    method: 'post',
});

//(商户) 查询商户人人贷配置
export const queryAgentConfig = makeRequest({
    url: PREFIX + 'merchant/agent/config',
    method: 'GET',
});

//(商户) 查询商户人人贷配置
export const agentConfigSave = makeRequest({
    url: PREFIX + 'merchant/agent/config/edit',
    method: 'POST',
});
