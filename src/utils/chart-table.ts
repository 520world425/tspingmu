import type { Ref } from 'vue';
import { nextTick } from 'vue';

/**
 * 处理工程巡检数据，统计各项目的正常项和异常项
 * @param data 原始工程巡检数据
 * @returns 处理后的项目统计数据
 */
export const processInspectionData = (data: any[]): Array<{
    name: string;
    normalCount: number;
    abnormalCount: number;
}> => {
    const projectStats: Record<string, { normalCount: number; abnormalCount: number }> = {};

    data.forEach(item => {
        const projectName = item.fields?.formData?.selectField_mco5ubm3 || '未知项目';
        const tableData = item.fields?.formData?.tableField_mco5ubmg || [];

        if (!projectStats[projectName]) {
            projectStats[projectName] = { normalCount: 0, abnormalCount: 0 };
        }

        tableData.forEach((row: any) => {
            const status = row.radioField_mco5ubmw;
            if (status === '是') {
                projectStats[projectName].normalCount++;
            } else if (status === '否') {
                projectStats[projectName].abnormalCount++;
            }
        });
    });

    return Object.entries(projectStats)
        .map(([name, stats]) => ({ name, ...stats }))
        .sort((a, b) => b.abnormalCount - a.abnormalCount);
};

/**
 * 启动滚动功能
 * @param tableBody 表格主体元素引用
 * @param projectInspectionStats 项目统计数据
 * @param scrollSpeed 滚动速度
 * @param isScrolling 是否滚动的状态
 * @returns 滚动定时器ID
 */
export const startScroll = (
    tableBody: Ref<HTMLElement | null>,
    projectInspectionStats: Ref<Array<{ name: string; normalCount: number; abnormalCount: number }>>,
    scrollSpeed: Ref<number>,
    isScrolling: Ref<boolean>
): number | null => {
    // 先声明变量再使用
    let scrollInterval: number | null = null;

    // 清除可能存在的旧定时器
    if (scrollInterval) {
        clearInterval(scrollInterval);
    }

    if (!tableBody.value) return null;

    const scrollContent = tableBody.value;
    let position = 0;
    const rowHeight = 48.5;
    const totalRows = projectInspectionStats.value.length;

    if (totalRows <= 1) return null;

    // 赋值定时器
    scrollInterval = setInterval(() => {
        if (!isScrolling.value) return;

        position += 1;
        if (position >= totalRows * rowHeight) {
            position = 0;
            scrollContent.style.transition = 'none';
            scrollContent.style.transform = `translateY(0)`;
            void scrollContent.offsetWidth;
            scrollContent.style.transition = 'transform 0.3s ease-out';
        } else {
            scrollContent.style.transition = 'transform 0.3s ease-out';
            scrollContent.style.transform = `translateY(-${position}px)`;
        }
    }, scrollSpeed.value);

    return scrollInterval;
};

/**
 * 清除滚动定时器
 * @param scrollInterval 定时器ID
 */
export const clearScrollInterval = (scrollInterval: number | null): void => {
    if (scrollInterval) {
        clearInterval(scrollInterval);
    }
};