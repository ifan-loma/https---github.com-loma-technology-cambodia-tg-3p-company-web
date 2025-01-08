import { getlogOut, post2FALogin, postpreLogin, queryMerchartInfo } from '@/api';
import { resetRouter } from '@/router';
import { usePermissionStore, useTabStore } from '@/store';
import { getToken, removeToken, setToken, toLogin, useSocket } from '@/utils';
import { defineStore } from 'pinia';

const TOKEN_TYPE = 'Bearer';

export const useUserStore = defineStore('userStore', {
    persist: {
        paths: ['username'],
    },
    state() {
        return {
            JWT: getToken(),
            upLoadUrl: `${window.BASE_URL}/kkr-merchant-orchestration-center/files/files-anon`,
            upLoadImgUrl: `${window.BASE_URL}/kkr-merchant-orchestration-center/files/uploadImage`,
            templateupLoadUrl: `${window.BASE_URL}/kkr-merchant-orchestration-center/merchant/active/upload/file`,
            region: '',
            first_time: false,
            oldPassword: '',
            password: '',
            username: '',
            qrUrl: '',
            deviceId: '',
            merchantCode: '',
            merchantInfo: '',
            isQrRequired: 0,
            secretCode: '',
            wsData: null,
        };
    },
    getters: {
        getJWT: state => (state.JWT ? `${TOKEN_TYPE} ${state.JWT}` : ''),
        getUploadUrl: state => state.upLoadUrl,
        getUploadImgUrl: state => state.upLoadImgUrl,
        gettemplateupLoadUrl: state => state.templateupLoadUrl,
        getFirstTime: state => state.first_time,
        getUserName: state => state.username,
        getMerchantCode: state => state.merchantCode,
        getOldPassWord: state => state.oldPassword,
        getMechantInfo: state => state.merchantInfo,
        getWsData: state => state.wsData,
    },
    actions: {
        async login(params: Request_API.loginParams) {
            this.JWT = '';
            const {
                datas: { access_token, first_time, qrUrl, isQrRequired, secretCode },
            } = await postpreLogin({ params });
            this.username = params.username;
            this.merchantCode = params.merchantCode;
            if (access_token) {
                this.first_time = first_time;
                this.setJWT(access_token);
                if (this.first_time) {
                    this.first_time = first_time;
                    this.oldPassword = params.password;
                    return Promise.reject();
                }
                setToken(access_token);
                return Promise.resolve();
            } else {
                this.password = params.password;
                this.isQrRequired = isQrRequired;
                this.secretCode = secretCode;
                this.qrUrl = qrUrl || '';
                return Promise.resolve(1);
            }
        },
        async twoWayLogin(params: Request_API.loginParams) {
            const {
                datas: { access_token, first_time },
            } = await post2FALogin({ params });
            this.first_time = first_time;
            this.setJWT(access_token);
            if (this.first_time) {
                this.first_time = first_time;
                this.oldPassword = params.password;
                return Promise.reject();
            }
            setToken(access_token);
            return Promise.resolve();
        },

        async setMerchantInfo() {
            try {
                const { datas } = await queryMerchartInfo();
                this.merchantInfo = datas;
            } catch (err) {
                console.error(err);
            }
        },
        setFirstTime(first_time: boolean, clear?: boolean) {
            this.first_time = first_time;
            if (!clear) {
                if (!first_time && this.JWT) setToken(this.JWT);
            }
        },

        setJWT(JWT: string) {
            this.JWT = JWT;
        },

        setwsData(wsData: any) {
            this.wsData = wsData;
        },
        setDeviceId(deviceId: string) {
            this.deviceId = deviceId;
        },
        setIpLocation(region: string) {
            this.region = region;
        },

        async logout() {
            const { resetTabStore } = useTabStore();
            const { resetPermission } = usePermissionStore();
            await getlogOut();
            this.JWT = '';
            this.username = '';
            this.merchantCode = '';
            this.password = '';
            this.oldPassword = '';
            toLogin();
            removeToken();
            resetPermission();
            resetTabStore();
            resetRouter();
        },
        async openWebSocket() {
            const { socket, on } = useSocket((window as any).WS_URL + '?access_token=' + this.JWT);
            on('colse', () => console.log('Socket closed'));

            on('open', (event: any) => {
                console.log('websocket连接伤服务器', event);
            });
            socket.on('message', (data: any) => {
                if (data && data !== 'PONG') {
                    this.wsData = JSON.parse(data);
                }
            });
        },
    },
});
