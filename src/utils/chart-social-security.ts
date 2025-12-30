// @/utils/chart-social-security.ts
import { Chart } from 'chart.js'; // 移除 TooltipItem 导入，使用更兼容的类型定义
import type { FormInstance } from '@/types/yida';

/**
 * 处理社保状态数据
 * @param personData 人员数据
 * @returns 统计后的社保状态数据
 */
export const processSocialSecurityData = (personData: FormInstance[]): {
    labels: string[];
    data: number[];
    colors: string[];
} => {
    const statusMap: Record<string, number> = {};
    const colors = [
        '#3669eb', '#FFCE56', '#FF6384', '#4BC0C0',
        '#9966FF', '#FF9F40', '#8B5CF6', '#6DD230',
        '#8E24AA', '#039BE5', '#F57C00', '#558B2F',
        '#E53935', '#00ACC1', '#7986CB'
    ];

    // 统计各社保状态数量（兼容字段为 undefined/空字符串的情况）
    personData.forEach(item => {
        // 逐层判断字段存在性，避免链式调用报错，空字符串默认归为"未知"
        const formData = item.fields?.formData;
        const status = formData
            ? (formData.textField_lxjpojwd?.trim() || '未知')
            : '未知';
        statusMap[status] = (statusMap[status] || 0) + 1;
    });

    // 转换为图表格式（确保 labels 和 data 一一对应）
    const labels = Object.keys(statusMap);
    const data = Object.values(statusMap);

    return {
        labels,
        data,
        colors: colors.slice(0, labels.length) // 颜色数量匹配标签，避免冗余
    };
};

/**
 * 创建或更新社保状态饼图
 * @param chartData 图表数据
 * @param chartInstance 现有图表实例
 * @returns 新的图表实例
 */
export const createOrUpdateSocialSecurityChart = (
    chartData: { labels: string[], data: number[], colors: string[] },
    chartInstance: Chart | null
): Promise<Chart | null> => {
    if (chartInstance) {
        chartInstance.destroy();
    }

    return new Promise(resolve => {
        setTimeout(() => {
            const canvas = document.getElementById('socialSecurityChartCanvas');
            if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
                console.warn('社保状态图表：未找到有效的 Canvas 元素');
                resolve(null);
                return;
            }

            const ctx = canvas.getContext('2d');
            if (!ctx) {
                console.warn('社保状态图表：无法获取 Canvas 2D 上下文');
                resolve(null);
                return;
            }

            const newChart = new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: chartData.labels,
                    datasets: [{
                        data: chartData.data,
                        backgroundColor: chartData.colors,
                        borderColor: '#FFFFFF', // 统一为深色边框
                        borderWidth: 1,        // 统一边框宽度
                        hoverOffset: 10        // 统一悬停偏移量
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: {             // 统一动画效果
                        duration: 1500,
                        easing: 'easeOutQuart'
                    },
                    plugins: {
                        legend: {
                            display: false     // 隐藏图例，与人员分布图表一致
                        },
                        tooltip: {
                            backgroundColor: 'rgba(18, 18, 43, 0.9)', // 统一 tooltip 背景
                            borderColor: 'rgba(255, 255, 255, 0.8)', // 统一边框颜色
                            borderWidth: 1,
                            padding: 12,
                            titleFont: {
                                family: 'LEDFont'              // 统一标题字体
                            },
                            bodyFont: {
                                family: 'LEDFont'              // 统一内容字体
                            },
                            callbacks: {
                                // 统一 tooltip 显示格式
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

            resolve(newChart);
        }, 100);
    });
};

/**
 * 销毁社保状态图表
 * @param chartInstance 图表实例
 */
export const destroySocialSecurityChart = (chartInstance: Chart | null) => {
    // 直接销毁，无需判断状态（Chart.js 内部兼容重复销毁）
    if (chartInstance) {
        chartInstance.destroy();
        console.log('社保状态图表：旧实例已销毁');
    }
};