// @/utils/schedule-utils.ts
/**
 * 设置周期性任务，在指定时间范围内每隔一定时间执行一次
 * @param startHour 开始小时（0-23）
 * @param endHour 结束小时（0-23）
 * @param intervalMinutes 间隔分钟数
 * @param callback 回调函数
 * @returns 包含两个定时器ID的对象
 */
export const schedulePeriodicTaskWithinRange = (
    startHour: number,
    endHour: number,
    intervalMinutes: number,
    callback: () => void,
    immediate: boolean = false
): { startTimerId: number; intervalTimerId: number | null } => {
    let intervalTimerId: number | null = null;

    // 计算距离开始时间的延迟
    const now = new Date();
    const startOfDay = new Date(now);
    startOfDay.setHours(startHour, 0, 0, 0);

    let delayToStart: number;
    if (now >= startOfDay) {
        // 如果当前时间已过今天开始时间，检查是否在时间范围内
        const endOfDay = new Date(now);
        endOfDay.setHours(endHour, 0, 0, 0);

        if (now <= endOfDay) {
            // 仅在immediate为true时才立即执行
            if (immediate) {
                callback();
            }
            delayToStart = 0;
        } else {
            // 明天开始
            startOfDay.setDate(startOfDay.getDate() + 1);
            delayToStart = startOfDay.getTime() - now.getTime();
        }
    } else {
        // 今天尚未到开始时间
        delayToStart = startOfDay.getTime() - now.getTime();
    }

    // 开始时间到达后执行的函数
    const startTask = () => {
        // 立即执行一次
        if (immediate) {
            callback();
        }

        // 设置周期性执行
        intervalTimerId = window.setInterval(() => {
            const current = new Date();
            const endTime = new Date(current);
            endTime.setHours(endHour, 0, 0, 0);

            // 检查是否在时间范围内
            if (current <= endTime) {
                callback();
            } else {
                // 超出时间范围，清除当前周期定时器
                if (intervalTimerId) {
                    clearInterval(intervalTimerId);
                    intervalTimerId = null;
                }
            }
        }, intervalMinutes * 60 * 1000);
    };

    // 设置开始定时器
    const startTimerId = window.setTimeout(startTask, delayToStart);

    return { startTimerId, intervalTimerId };
};
/**
 * 清除周期性任务
 * @param timers 包含startTimerId和intervalTimerId的对象
 */
export const clearPeriodicTask = (timers: { startTimerId: number; intervalTimerId: number | null }) => {
    clearTimeout(timers.startTimerId);
    if (timers.intervalTimerId) {
        clearInterval(timers.intervalTimerId);
    }
};