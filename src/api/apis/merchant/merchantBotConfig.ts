import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

export const _postfindTelegramBotList = makeRequest({
    url: PREFIX + 'merchant/telegram/list',
    method: 'post',
});
export const _postSaveTelegramBot = makeRequest({
    url: PREFIX + 'merchant/telegram/save',
    method: 'post',
});
export const _postUpdateTelegramBot = makeRequest({
    url: PREFIX + 'merchant/telegram/edit',
    method: 'post',
});

export const deleteTelegramBot = (id: number) =>
    makeRequest({
        url: PREFIX + `merchant/telegram/deleteById/${id}`,
        method: 'post',
    })();

export const _postgetTelegramBotById = (id: number) =>
    makeRequest({
        url: PREFIX + `merchant/telegram/getTelegramBotById/${id}`,
        method: 'post',
    })();

export const postfindCommandSetting = makeRequest<any, any>({
    url: PREFIX + 'merchant/telegram/reply/config/get',
    method: 'post',
});

export const saveCommandGameGroup = makeRequest<any, any>({
    url: PREFIX + 'merchant/telegram/reply/config/edit',
    method: 'post',
});
export const getRobotInstructionList = makeRequest({
    url: PREFIX + 'merchant/robot/instructions/list',
    method: 'post',
});

export const saveRobotInstruction = makeRequest({
    url: PREFIX + 'merchant/robot/instructions/save',
    method: 'post',
});
export const updateRobotInstruction = makeRequest({
    url: PREFIX + 'merchant/robot/instructions/update',
    method: 'post',
});

export const deleteRobotInstruction = (id: number) =>
    makeRequest<null>({
        url: PREFIX + 'merchant/robot/instructions/delete/' + id,
        method: 'delete',
    })();
