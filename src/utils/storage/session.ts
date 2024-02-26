export function setSession(key: string, value: unknown) {
    window.sessionStorage.setItem(key, JSON.stringify(value));
}

export function getSession<T>(key: string) {
    return window.sessionStorage.getItem(key) ? (JSON.parse(window.sessionStorage.getItem(key) as string) as T) : '';
}

export function removeSession(key: string) {
    window.sessionStorage.removeItem(key);
}

export function clearSession() {
    window.sessionStorage.clear();
}
