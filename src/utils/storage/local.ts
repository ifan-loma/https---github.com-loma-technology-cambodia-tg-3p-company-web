export function setLocal(key: string, value: unknown) {
    window.localStorage.setItem(key, JSON.stringify(value));
}

export function getLocal<T>(key: string) {
    return window.localStorage.getItem(key) ? (JSON.parse(window.localStorage.getItem(key) as string) as T) : '';
}

export function removeLocal(key: string) {
    window.localStorage.removeItem(key);
}

export function clearLocal() {
    window.localStorage.clear();
}
