// src/utils/chart-gender.ts

/**
 * 处理人员数据并统计性别、党员和学历信息
 * @param personData 原始人员数据
 * @returns 处理后的统计数据
 */
export const processPersonStats = (personData: any[]): {
    total: number;
    male: number;
    female: number;
    partyMember: number;
    education: {
        master: number;
        bachelor: number;
        college: number;
        highSchoolAndBelow: number;
    }
} => {
    let maleCount = 0;
    let femaleCount = 0;
    let partyMemberCount = 0;
    let masterCount = 0;
    let bachelorCount = 0;
    let collegeCount = 0;
    let highSchoolAndBelowCount = 0;

    // 统计性别、党员和学历数量
    personData.forEach(item => {
        // 统计性别
        const gender = item.fields?.formData?.textField_ltzfgujk?.trim() || '';
        if (gender === '男') {
            maleCount++;
        } else if (gender === '女') {
            femaleCount++;
        }

        // 统计党员
        const politicalStatus = item.fields?.formData?.selectField_m0une4up?.trim() || '';
        if (politicalStatus === '党员') {
            partyMemberCount++;
        }

        // 统计学历
        const education = item.fields?.formData?.selectField_ltzfgujy?.trim() || '';
        if (education === '硕士') {
            masterCount++;
        } else if (education === '本科') {
            bachelorCount++;
        } else if (education === '大专') {
            collegeCount++;
        } else {
            // 其余或未填写的都归为高中及以下
            highSchoolAndBelowCount++;
        }
    });

    return {
        total: personData.length,
        male: maleCount,
        female: femaleCount,
        partyMember: partyMemberCount,
        education: {
            master: masterCount,
            bachelor: bachelorCount,
            college: collegeCount,
            highSchoolAndBelow: highSchoolAndBelowCount
        }
    };
};