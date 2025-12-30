import { Chart } from 'chart.js';

/**
 * 销毁已存在的图表实例
 * @param chartInstance 图表实例引用
 */
export const destroyChart = (chartInstance: Chart | null): void => {
    if (chartInstance) {
        chartInstance.destroy();
    }
};
/**
 * 处理绩效数据并转换为图表格式
 * @param formData 原始表单数据
 * @returns 处理后的图表数据
 */
export const processPerformanceData = (formData: any[]): {
    chartData: any[],
    originalChartData: any[]
} => {
    const scores: number[] = [];
    // 获取当前年月
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1; // 月份从0开始，+1转为实际月份

    formData.forEach(item => {
        // 解析创建时间
        const createTime = item.createTime || item.createdTimeGMT;
        if (!createTime) return;

        // 提取创建时间的年月
        const createDate = new Date(createTime);
        const createYear = createDate.getFullYear();
        const createMonth = createDate.getMonth() + 1;

        // 只处理当前月份的数据
        if (createYear !== currentYear || createMonth !== currentMonth) {
            return;
        }

        // 处理分数数据
        const score = item.fields?.formData?.numberField_md46kpix;
        if (score !== undefined && score !== null && score !== '') {
            const numericScore = typeof score === 'string' ? parseFloat(score) : score;
            if (!isNaN(numericScore)) {
                scores.push(numericScore);
            }
        }
    });

    const above60 = scores.filter(score => score >= 60).length;
    const below60Above0 = scores.filter(score => score > 0 && score < 60).length;
    const zeroAndBelow = scores.filter(score => score <= 0).length;
    const total = scores.length;

    const originalChartData = [
        {
            label: '60分及以上',
            value: above60,
            percentage: total > 0 ? ((above60 / total) * 100).toFixed(1) : '0',
            color: '#36A2EB'
        },
        {
            label: '0-60分',
            value: below60Above0,
            percentage: total > 0 ? ((below60Above0 / total) * 100).toFixed(1) : '0',
            color: '#FFCE56'
        },
        {
            label: '0分及以下',
            value: zeroAndBelow,
            percentage: total > 0 ? ((zeroAndBelow / total) * 100).toFixed(1) : '0',
            color: '#FF6384'
        }
    ];

    const chartData = originalChartData.filter(item => item.value > 0);

    return { chartData, originalChartData };
};