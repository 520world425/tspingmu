// @/utils/chart-age.ts
import { Chart } from 'chart.js';
import type { FormInstance } from '@/types/yida';

/**
 * 处理年龄分布数据
 * @param personData 人员数据
 * @returns 分组后的年龄分布数据
 */
export const processAgeDistribution = (personData: FormInstance[]): {
    labels: string[];
    data: number[];
} => {
    // 初始化年龄分组计数（使用新的分段范围）
    const ageGroups = {
        '20以下': 0,
        '20-25': 0,
        '26-30': 0,
        '31-35': 0,
        '36-40': 0,
        '41-45': 0,
        '46-50': 0,
        '51-55': 0,
        '56-60': 0,
        '61-65': 0
    };

    personData.forEach(item => {
        // 获取年龄字段值（numberField_lu2a965f）
        const age = Number(item.fields?.formData?.numberField_lu2a965f) || 0;

        // 根据新的年龄范围分组
        if (age < 20) {
            ageGroups['20以下']++;
        } else if (age >= 20 && age <= 25) {
            ageGroups['20-25']++;
        } else if (age >= 26 && age <= 30) {
            ageGroups['26-30']++;
        } else if (age >= 31 && age <= 35) {
            ageGroups['31-35']++;
        } else if (age >= 36 && age <= 40) {
            ageGroups['36-40']++;
        } else if (age >= 41 && age <= 45) {
            ageGroups['41-45']++;
        } else if (age >= 46 && age <= 50) {
            ageGroups['46-50']++;
        } else if (age >= 51 && age <= 55) {
            ageGroups['51-55']++;
        } else if (age >= 56 && age <= 60) {
            ageGroups['56-60']++;
        } else if (age >= 61 && age <= 65) {
            ageGroups['61-65']++;
        }
    });

    // 转换为图表所需格式
    return {
        labels: Object.keys(ageGroups),
        data: Object.values(ageGroups)
    };
};

// 以下代码保持不变...
export const createOrUpdateAgeChart = (
    chartData: { labels: string[], data: number[] },
    chartInstance: Chart | null
): Promise<Chart | null> => {
    // 销毁旧图表
    if (chartInstance) {
        chartInstance.destroy();
    }

    return new Promise(resolve => {
        setTimeout(() => {
            const canvas = document.getElementById('ageChartCanvas') as HTMLCanvasElement | null;

            if (!canvas) {
                resolve(null);
                return;
            }

            const ctx = canvas.getContext('2d');
            if (!ctx) {
                resolve(null);
                return;
            }

            const newChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: chartData.labels,
                    datasets: [{
                        label: '年龄分布',
                        data: chartData.data,
                        backgroundColor: 'rgba(255, 255, 255, 0.7)',
                        borderColor: 'rgba(0, 0, 0, 1)',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: {
                            ticks: {
                                color: '#333333',
                            },
                            grid: {
                                color: 'rgba(255, 255, 255, 0.3)'
                            }
                        },
                        y: {
                            beginAtZero: true,
                            ticks: {
                                precision: 0,
                                color: '#333333',
                            },
                            grid: {
                                color: 'rgba(255, 255, 255, 0.3)'
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            labels: {
                                color: '#333333',
                                font: {
                                    family: 'LEDFont'
                                }
                            }
                        }
                    }
                }
            });

            resolve(newChart);
        }, 100);
    });
};

export const destroyAgeChart = (chartInstance: Chart | null) => {
    if (chartInstance) {
        chartInstance.destroy();
    }
};