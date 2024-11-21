/*
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-03-08 11:16:45
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\utils\common\date.ts
 */
import dayjs from 'dayjs';

/**
 * @description:今日
 * @return {*}
 */
export function getToday(): any {
    const now = dayjs();
    const curdate = now.format('YYYY-MM-DD');
    const startDateWithoutTime = now.startOf('day').format('YYYY-MM-DD');
    const endDateWithoutTime = now.endOf('day').format('YYYY-MM-DD');
    const startDate = now.startOf('day').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.endOf('day').format('YYYY-MM-DD HH:mm:ss');
    const startTime = now.startOf('day').valueOf();
    const endTime = now.endOf('day').valueOf();

    return {
        curdate,
        startDateWithoutTime,
        endDateWithoutTime,
        startDate,
        endDate,
        startTime,
        endTime,
    };
}

/**
 * @description: 昨日
 * @return {*}
 */
export function getYesterday(): any {
    const now = dayjs();
    const curdate = now.subtract(1, 'day').format('YYYY-MM-DD');
    const startDateWithoutTime = now.subtract(1, 'day').startOf('day').format('YYYY-MM-DD');
    const endDateWithoutTime = now.subtract(1, 'day').endOf('day').format('YYYY-MM-DD');
    const startDate = now.subtract(1, 'day').startOf('day').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.subtract(1, 'day').endOf('day').format('YYYY-MM-DD HH:mm:ss');
    const startTime = now.subtract(1, 'day').startOf('day').valueOf();
    const endTime = now.subtract(1, 'day').endOf('day').valueOf();

    return {
        curdate,
        startDateWithoutTime,
        endDateWithoutTime,
        startDate,
        endDate,
        startTime,
        endTime,
    };
}

/**
 * @description: 前三天
 * @return {*}
 */
export function getFirstThreeDay(): any {
    const now = dayjs();
    const curdate = now.subtract(3, 'day').format('YYYY-MM-DD');
    const startDateWithoutTime = now.subtract(3, 'day').startOf('day').format('YYYY-MM-DD');
    const endDateWithoutTime = now.subtract(1, 'day').endOf('day').format('YYYY-MM-DD');
    const startDate = now.subtract(3, 'day').startOf('day').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.subtract(1, 'day').endOf('day').format('YYYY-MM-DD HH:mm:ss');
    const startTime = now.subtract(3, 'day').startOf('day').valueOf();
    const endTime = now.subtract(1, 'day').endOf('day').valueOf();
    return {
        curdate,
        startDateWithoutTime,
        endDateWithoutTime,
        startDate,
        endDate,
        startTime,
        endTime,
    };
}

/**
 * @description: 本周
 * @return {*}
 */
export function getWeek(): any {
    const now = dayjs();
    const curdate = now.endOf('week').add(1, 'day').format('YYYY-MM-DD');
    const curWeekDate = now.startOf('week').add(1, 'day').format('YYYY-MM-DD');
    const curWeek = now.startOf('week').add(1, 'day').format('YYYY-MM-DD 00:00:00');
    const startDate = now.startOf('week').add(1, 'day').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.endOf('week').add(1, 'day').format('YYYY-MM-DD HH:mm:ss');
    const startDateWithoutTime = now.startOf('week').add(1, 'day').format('YYYY-MM-DD');
    const endDateWithoutTime = now.endOf('week').add(1, 'day').format('YYYY-MM-DD');
    const startTime = now.startOf('week').add(1, 'day').valueOf();
    const endTime = now.endOf('week').add(1, 'day').valueOf();

    return {
        curdate,
        curWeekDate,
        curWeek,
        startDateWithoutTime,
        endDateWithoutTime,
        startDate,
        endDate,
        startTime,
        endTime,
    };
}

/**
 * @description: 上周
 * @return {*}
 */
export function getLastWeek(): any {
    const now = dayjs();
    const startDate = now.add(-1, 'week').startOf('week').add(1, 'day').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.add(-1, 'week').endOf('week').add(1, 'day').format('YYYY-MM-DD HH:mm:ss');
    const startDateWithoutTime = now.add(-1, 'week').startOf('week').add(1, 'day').format('YYYY-MM-DD');
    const endDateWithoutTime = now.add(-1, 'week').endOf('week').add(1, 'day').format('YYYY-MM-DD');
    const startTime = now.add(-1, 'week').startOf('week').add(1, 'day').valueOf();
    const endTime = now.add(-1, 'week').endOf('week').add(1, 'day').valueOf();

    return {
        startDate,
        endDate,
        startTime,
        endTime,
        startDateWithoutTime,
        endDateWithoutTime,
    };
}

/**
 * @description: 本月
 * @return {*}
 */
export function getMonth(): any {
    const now = dayjs();
    const curdate = now.endOf('month').format('YYYY-MM-DD');
    const curMonth = now.startOf('month').format('YYYY-MM-DD 00:00:00');
    const startDateWithoutTime = now.startOf('month').format('YYYY-MM-DD');
    const endDateWithoutTime = now.endOf('month').format('YYYY-MM-DD');
    const startDate = now.startOf('month').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.endOf('month').format('YYYY-MM-DD HH:mm:ss');
    const startTime = now.startOf('month').valueOf();
    const endTime = now.endOf('month').valueOf();

    return {
        curdate,
        curMonth,
        startDateWithoutTime,
        endDateWithoutTime,
        startDate,
        endDate,
        startTime,
        endTime,
    };
}

/**
 * @description: 上月
 * @return {*}
 */
export function getLastMonth(): any {
    const now = dayjs();
    const startDateWithoutTime = now.add(-1, 'month').startOf('month').format('YYYY-MM-DD');
    const endDateWithoutTime = now.add(-1, 'month').endOf('month').format('YYYY-MM-DD');
    const startDate = now.add(-1, 'month').startOf('month').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.add(-1, 'month').endOf('month').format('YYYY-MM-DD HH:mm:ss');
    const startTime = now.add(-1, 'month').startOf('month').valueOf();
    const endTime = now.add(-1, 'month').endOf('month').valueOf();

    return {
        startDateWithoutTime,
        endDateWithoutTime,
        startDate,
        endDate,
        startTime,
        endTime,
    };
}

/**
 * @description: 最近三个月
 * @return {*}
 */
export function getLastThreeMonths(): any {
    const now = dayjs();
    const startDate = now.add(-2, 'month').startOf('month').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.add(0, 'month').endOf('month').format('YYYY-MM-DD HH:mm:ss');
    const startDateWithoutTime = now.add(-2, 'month').startOf('month').format('YYYY-MM-DD');
    const endDateWithoutTime = now.add(-1, 'month').endOf('month').format('YYYY-MM-DD');
    const startTime = now.add(-2, 'month').startOf('month').valueOf();
    const endTime = now.add(-1, 'month').endOf('month').valueOf();
    return {
        startDate,
        endDate,
        startTime,
        endTime,
        startDateWithoutTime,
        endDateWithoutTime,
    };
}

/**
 * Returns the current date and time as a string in the format "YYYYMMDDHHmmss".
 */
export function getCurrentDateTimeString(): string {
    const now = dayjs();
    const formattedDate = now.format('YYYYMMDDHHmmss');
    return formattedDate;
}
