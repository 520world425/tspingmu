// @/utils/chart-star.ts
import { Chart } from 'chart.js';
import type { FormInstance } from '@/types/yida';

// 定义需要统计的子公司列表
export const targetCompanies = [
    '成都圣可露物业服务有限公司',
    '公德单位公司',
    '公德医院公司',
    '公德保安公司',
    '公德住宅公司'
];

// 星级等级
export const starLevels = ['一星级', '二星级', '三星级', '四星级', '五星级'];

// 星级对应的颜色
export const starColors = [
    '#FF6384', '#FF9F40', '#FFCE56', '#4BC0C0', '#36A2EB'
];

// 处理星级分布数据
export const processStarData = (qualityData: FormInstance[]) => {
    // 存储每个子公司的星级统计
    const companyStarMap: Record<string, Record<string, number>> = {};

    // 初始化目标公司的统计数据
    targetCompanies.forEach(company => {
        companyStarMap[company] = {
            '一星级': 0,
            '二星级': 0,
            '三星级': 0,
            '四星级': 0,
            '五星级': 0
        };
    });

    // 统计星级数据
    qualityData.forEach(item => {
        // 获取子公司名称和服务星级
        const company = item.fields?.formData?.textField_lvz1y4w4 || '未知公司';
        const star = item.fields?.formData?.textField_lwjzemk8 || '未知星级';

        // 只统计指定的子公司和星级
        if (targetCompanies.includes(company) && starLevels.includes(star)) {
            companyStarMap[company][star]++;
        }
    });

    // 转换为图表所需格式
    const labels = targetCompanies; // 使用指定的公司顺序
    const datasets = starLevels.map((level, index) => ({
        label: level,
        data: labels.map(company => companyStarMap[company][level]),
        backgroundColor: starColors[index],
        borderWidth: 1
    }));

    return { labels, datasets };
};

// 初始化星级分布柱状图
export const initStarChart = (canvas: HTMLCanvasElement, data: any): Chart => {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        throw new Error('无法获取Canvas上下文');
    }

    return new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: data.datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    stacked: false,
                    title: {
                        display: true,
                    },
                    // 添加x轴标签字体大小设置
                    ticks: {
                        color: '#333333',
                        font: {
                            family: 'LEDFont'
                        },
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 1)'
                    }
                },
                y: {
                    stacked: false,
                    title: {
                        display: true,
                    },
                    beginAtZero: true,
                    ticks: {
                        color: '#333333',
                        font: {
                            family: 'LEDFont'
                        },
                        precision: 0 // 确保Y轴只显示整数
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 1)'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: '#333333'
                    }
                },
                title: {
                    display: false
                }
            }
        }
    });
};

// 创建或更新星级分布柱状图
export const createOrUpdateStarChart = (
    chartData: any,
    chartInstance: Chart | null,
): Promise<Chart | null> => {
    // 销毁旧图表
    if (chartInstance) {
        chartInstance.destroy();
    }

    return new Promise(resolve => {
        setTimeout(() => {
            const canvas = document.getElementById('starChartCanvas') as HTMLCanvasElement | null;

            if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
                setTimeout(() => {
                    const retryCanvas = document.getElementById('starChartCanvas') as HTMLCanvasElement | null;
                    if (retryCanvas && retryCanvas instanceof HTMLCanvasElement) {
                        const newChart = initStarChart(retryCanvas, chartData);
                        resolve(newChart);
                    } else {
                        resolve(null);
                    }
                }, 500);
                return;
            }

            const newChart = initStarChart(canvas, chartData);
            resolve(newChart);
        }, 100);
    });
};

// 销毁星级图表
export const destroyStarChart = (chartInstance: Chart | null) => {
    if (chartInstance) {
        chartInstance.destroy();
    }
};
