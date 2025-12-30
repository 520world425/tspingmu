// led-utils.ts
import type { FormInstance } from '@/types/yida';

export const subsidiaryCompanies = [
    '公德医院公司',
    '公德单位公司',
    '公德住宅公司',
    '新景山环卫公司',
    '公德家政公司',
    '圣可露学校公司'
];

/**
 * 处理采购数据，计算各子公司月杂支总费用
 * @param data 采购系统数据
 * @returns LED 显示所需格式数据
 */
export const processLedData = (data: FormInstance[], dailyData: FormInstance[] = []): Array<{
    company: string;
    monthlyExpense: number;
    dailyExpense: number;
}> => {
    // 初始化各公司费用统计
    const expenseMap: Record<string, number> = {};
    const dailyExpenseMap: Record<string, number> = {};
    subsidiaryCompanies.forEach(company => {
        expenseMap[company] = 0;
        dailyExpenseMap[company] = 0;
    });

    // 获取当前年月（用于过滤本月数据）
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1; // 月份从0开始，+1转为实际月份

    // 累加各公司的申请杂支费用（仅统计本月数据）
    data.forEach(item => {
        // 解析创建时间
        const createTime = item.createTime || item.createdTimeGMT;
        if (!createTime) return;

        // 提取年月（兼容ISO格式和其他常见格式）
        const createDate = new Date(createTime);
        const createYear = createDate.getFullYear();
        const createMonth = createDate.getMonth() + 1;

        // 只处理本月数据
        if (createYear !== currentYear || createMonth !== currentMonth) {
            return;
        }

        const company = item.fields?.formData?.textField_md5aw0ri || '';
        const expense = Number(item.fields?.formData?.numberField_md2vl5ha) || 0;

        if (subsidiaryCompanies.includes(company)) {
            expenseMap[company] += expense;
        }
    });

    // 处理当日数据
    const today = new Date().toISOString().split('T')[0]; // 获取今天的日期（YYYY-MM-DD）
    dailyData.forEach(item => {
        // 检查日期是否为今天
        const createDate = item.fields?.createdTimeGMT?.split('T')[0] || '';
        if (createDate !== today) return;

        // 检查状态是否为同意
        const status = item.fields?.formData?.textField_meqp8puc || '';
        if (status !== '同意') return;

        // 累加金额
        const company = item.fields?.formData?.textField_md5o7hjy || '';
        const amount = Number(item.fields?.formData?.numberField_md2qvg96) || 0;

        if (subsidiaryCompanies.includes(company)) {
            dailyExpenseMap[company] += amount;
        }
    });

    // 转换为LED显示格式
    return subsidiaryCompanies.map(company => ({
        company,
        monthlyExpense: expenseMap[company],
        dailyExpense: dailyExpenseMap[company]
    }));
};