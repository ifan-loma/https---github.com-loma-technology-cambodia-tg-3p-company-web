import dayjs from 'dayjs';

type Time = undefined | string | Date;

/** 格式化时间，默认格式：YYYY-MM-DD HH:mm:ss */
export function formatDateTime(time: Time, format = 'YYYY-MM-DD HH:mm:ss'): string {
    return dayjs(time).format(format);
}

/** 格式化日期，默认格式：YYYY-MM-DD */
export function formatDate(date: Time = undefined, format = 'YYYY-MM-DD') {
    return formatDateTime(date, format);
}

export const stringify = (obj: object) => {
    const sep = '&';
    const eq = '=';
    let str = '';
    for (let k in obj) {
        str += k + eq + obj[k as keyof typeof obj] + sep;
    }
    return str.slice(0, -1);
};

export const isDevelopment = () => {
    return import.meta.env.MODE === 'development';
};

export function round2Digit(value: number) {
    return value && (Math.round(value * 100) / 100).toFixed(2);
}

export function getTreeIds(tree: any, key = 'subMenus', value = 'id') {
    let ids: number[] = [];
    for (let i = 0; i < tree.length; i++) {
        ids.push(tree[i][value]);
        if (tree[i][key] && tree[i][key].length > 0) {
            ids = ids.concat(getTreeIds(tree[i][key], key, value));
        }
    }
    return ids;
}

export function noSideSpace(value: string) {
    return !/ /g.test(value);
}

export function validateWithoutWhitespace(value: string) {
    return /^\S+$/.test(value);
}
export function downloadTemplate() {
    const link = document.createElement('a');
    link.href = import.meta.env.BASE_URL + 'public/活动会员模板.xlsx';
    link.download = '活动会员模板.xlsx';
    link.click();
}
