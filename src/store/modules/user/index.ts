import { usePermissionStore, useTabStore } from '@/store';
import { getToken, removeToken, setToken, toLogin } from '@/utils';
import { defineStore } from 'pinia';

import { resetRouter } from '@/router';

import { getlogOut, post2FALogin, postpreLogin } from '@/api';

const TOKEN_TYPE = 'Bearer';

export const useUserStore = defineStore('userStore', {
    persist: {
        paths: ['username'],
    },
    state() {
        return {
            JWT: getToken(),
            upLoadUrl: `${window.BASE_URL}/merchant-backend-center/files/files-anon`,
            upLoadImgUrl: `${window.BASE_URL}/merchant-backend-center/files/uploadImage`,
            templateupLoadUrl: `${window.BASE_URL}/merchant-backend-center/merchant/active/upload/file`,
            region: '',
            first_time: false,
            oldPassword: '',
            password: '',
            username: '',
            qrcode: '',
            deviceId: '',
            merchant_code: '',
        };
    },
    getters: {
        getJWT: state => (state.JWT ? `${TOKEN_TYPE} ${state.JWT}` : ''),
        getUploadUrl: state => state.upLoadUrl,
        getUploadImgUrl: state => state.upLoadImgUrl,
        gettemplateupLoadUrl: state => state.templateupLoadUrl,
        getFirstTime: state => state.first_time,
        getUserName: state => state.username,
        getMerchantCode: state => state.merchant_code,
        getOldPassWord: state => state.oldPassword,
    },
    actions: {
        async login(params: Request_API.loginParams) {
            this.JWT = '';
            const {
                datas: { access_token, first_time, datas },
            } = await postpreLogin({ params });
            this.username = params.username;
            this.merchant_code = params.merchant_code;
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
                this.qrcode = datas || '';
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

        setFirstTime(first_time: boolean, clear?: boolean) {
            this.first_time = first_time;
            if (!clear) {
                if (!first_time && this.JWT) setToken(this.JWT);
            }
        },

        setJWT(JWT: string) {
            this.JWT = JWT;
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
            this.merchant_code = '';
            this.password = '';
            this.oldPassword = '';
            toLogin();
            removeToken();
            resetPermission();
            resetTabStore();
            resetRouter();
        },
    },
});
