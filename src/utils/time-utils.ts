/**
 * 更新当前时间并格式化
 * @returns 格式化后的时间字符串
 */
export const getFormattedTime = (): string => {
    const now = new Date();
    return now.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
};

/**
 * 启动时间更新定时器
 * @param callback 时间更新后的回调函数
 * @returns 定时器ID
 */
export const startTimeInterval = (callback: () => void): number => {
    // 立即执行一次
    callback();
    // 每秒更新一次
    return setInterval(callback, 1000);
};

/**
 * 清除时间定时器
 * @param intervalId 定时器ID
 */
export const clearTimeInterval = (intervalId: number | null): void => {
    if (intervalId) {
        clearInterval(intervalId);
    }
};