import { getLocal, removeLocal, setLocal } from '@/utils';

const TOKEN_CODE = 'access_token';

export function getToken() {
    return getLocal<string>(TOKEN_CODE);
}

export function setToken(token: string) {
    setLocal(TOKEN_CODE, token);
}

export function removeToken() {
    removeLocal(TOKEN_CODE);
}
