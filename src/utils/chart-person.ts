// src/utils/chart-person.ts
import { Chart } from 'chart.js';

/**
 * 销毁已存在的图表实例
 * @param chartInstance 图表实例引用
 */
export const destroyPersonChart = (chartInstance: Chart | null): void => {
    if (chartInstance) {
        chartInstance.destroy();
    }
};

/**
 * 初始化人员分布饼状图
 * @param canvas Canvas元素
 * @param chartData 图表数据
 * @returns 图表实例
 */
export const initPersonPieChart = (canvas: HTMLCanvasElement, chartData: any[]): Chart => {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        throw new Error('无法获取Canvas上下文');
    }

    return new Chart(ctx, {
        type: 'pie',
        data: {
            labels: chartData.map(item => item.label),
            datasets: [{
                data: chartData.map(item => item.value),
                backgroundColor: [
                    '#36A2EB', '#FFCE56', '#FF6384', '#4BC0C0', '#9966FF',
                    '#FF9F40', '#2DD4BF', '#6DD230', '#F957BA', '#B28DFF'
                ],
                borderColor: '#FFFFFF',
                borderWidth: 1,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 1500,
                easing: 'easeOutQuart'
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(18, 18, 43, 0.9)',
                    borderColor: 'rgba(255, 255, 255, 0.8)',
                    borderWidth: 1,
                    padding: 12,
                    titleFont: {
                        family: 'Courier New'
                    },
                    bodyFont: {
                        family: 'Courier New'
                    },
                    callbacks: {
                        label: (context: any) => {
                            const label = context.label || '';
                            const value = context.raw as number;
                            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value}人 (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
};

/**
 * 创建或更新人员分布饼状图
 * @param chartData 图表数据
 * @param chartInstance 图表实例引用
 * @returns Promise<Chart | null> 新的图表实例Promise
 */
export const createOrUpdatePersonChart = (
    chartData: any[],
    chartInstance: Chart | null,
): Promise<Chart | null> => {
    destroyPersonChart(chartInstance);

    return new Promise(resolve => {
        setTimeout(() => {
            const canvas = document.getElementById('personChartCanvas') as HTMLCanvasElement | null;

            if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
                setTimeout(() => {
                    const retryCanvas = document.getElementById('personChartCanvas') as HTMLCanvasElement | null;
                    if (retryCanvas && retryCanvas instanceof HTMLCanvasElement) {
                        const newChart = initPersonPieChart(retryCanvas, chartData);
                        resolve(newChart);
                    } else {
                        resolve(null);
                    }
                }, 500);
                return;
            }

            const newChart = initPersonPieChart(canvas, chartData);
            resolve(newChart);
        }, 100);
    });
};

/**
 * 处理人员数据并按公司类型分组
 * @param personData 原始人员数据
 * @returns 处理后的图表数据
 */
export const processPersonData = (personData: any[]): {
    chartData: any[],
    originalChartData: any[]
} => {
    // 定义公司类型分组
    const companyTypes = [
        '公德保安公司',
        '公德集团',
        '公德单位公司',
        '公德医院公司',
        '新景山环卫公司',
        '圣可露学校公司',
        '康养事业部',
        '劳务派遣',
        '公德市外物业公司',
        '科技公司'
    ];

    // 初始化计数对象
    const countMap: Record<string, number> = {};
    companyTypes.forEach(type => {
        countMap[type] = 0;
    });
    let otherCount = 0;

    // 统计各公司类型人数
    personData.forEach(item => {
        const company = item.fields?.formData?.selectField_ltzfguiy || '';
        if (companyTypes.includes(company)) {
            countMap[company]++;
        } else {
            otherCount++;
        }
    });

    // 转换为图表数据格式
    const originalChartData = companyTypes.map(type => ({
        label: type,
        value: countMap[type],
        percentage: 0 // 临时值，后续计算
    }));

    // 添加"其他"类别
    originalChartData.push({
        label: '其他',
        value: otherCount,
        percentage: 0
    });

    // 计算百分比
    const total = personData.length;
    originalChartData.forEach(item => {
        // 改为返回数字类型，保留一位小数
        item.percentage = total > 0 ? Math.round((item.value / total) * 1000) / 10 : 0;
    });

    // 过滤掉数值为0的项
    const chartData = originalChartData.filter(item => item.value > 0);

    return { chartData, originalChartData };
};