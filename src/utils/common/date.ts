import dayjs from 'dayjs';

export function getToday() {
    const now = dayjs();
    const curdate = now.format('YYYY-MM-DD');
    const startDate = now.startOf('day').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.endOf('day').format('YYYY-MM-DD HH:mm:ss');
    const startTime = now.startOf('day').valueOf();
    const endTime = now.endOf('day').valueOf();

    return {
        curdate,
        startDate,
        endDate,
        startTime,
        endTime,
    };
}

export function getYesterday() {
    const now = dayjs();
    const curdate = now.subtract(1, 'day').format('YYYY-MM-DD');
    const startDate = now.subtract(1, 'day').startOf('day').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.subtract(1, 'day').endOf('day').format('YYYY-MM-DD HH:mm:ss');
    const startTime = now.subtract(1, 'day').startOf('day').valueOf();
    const endTime = now.subtract(1, 'day').endOf('day').valueOf();

    return {
        curdate,
        startDate,
        endDate,
        startTime,
        endTime,
    };
}

export function getMonth() {
    const now = dayjs();
    const curdate = now.endOf('month').format('YYYY-MM-DD');
    const curMonth = now.startOf('month').format('YYYY-MM-DD 00:00:00');
    const startDate = now.startOf('month').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.endOf('month').format('YYYY-MM-DD HH:mm:ss');
    const startTime = now.startOf('month').valueOf();
    const endTime = now.endOf('month').valueOf();

    return {
        curdate,
        curMonth,
        startDate,
        endDate,
        startTime,
        endTime,
    };
}

export function getLastMonth() {
    const now = dayjs();
    const startDate = now.add(-1, 'month').startOf('month').format('YYYY-MM-DD HH:mm:ss');
    const endDate = now.add(-1, 'month').endOf('month').format('YYYY-MM-DD HH:mm:ss');
    const startTime = now.add(-1, 'month').startOf('month').valueOf();
    const endTime = now.add(-1, 'month').endOf('month').valueOf();

    return {
        startDate,
        endDate,
        startTime,
        endTime,
    };
}
