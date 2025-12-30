<template>
  <div class="performance-dashboard">
    <!-- 标题和时间容器 -->
    <div class="header-container">
      <div class="title-wrapper">
        <h2>公德物业数据大屏幕</h2>
      </div>
      <div class="time-display">
        <span class="time-label">当前时间：</span>
        <span class="current-time">{{ currentTime }}</span>
      </div>
    </div>

    <!-- 加载状态和错误提示 -->
    <div v-if="loading" class="loading">正在加载数据...</div>
    <div v-if="error" class="error">
      ⚠️ {{ errorMessage }}
    </div>

    <!-- 2x2网格容器 -->
    <div v-if="!loading && !error" class="grid-container">
      <!-- 第一行第一列 - 分为左右两个区域 -->
      <div class="grid-item row-1 col-1 split-container">
        <!-- 左半区域 - 子公司星级分布柱状图 -->
        <div class="split-up">
          <div v-if="starChartData.labels.length > 0" class="chart-container">
            <h3>各子公司服务星级分布</h3>
            <div class="bar-chart">
              <div class="chart-wrapper">
                <canvas id="starChartCanvas"></canvas>
              </div>
            </div>
          </div>
          <div v-else class="no-data">
            <p>暂无星级分布数据</p>
          </div>
        </div>

        <!-- 右半区域 - 年龄分布柱状图 -->
        <div class="split-down">
          <div v-if="ageChartData.labels.length > 0" class="chart-container">
            <h3>人员年龄分布统计</h3>
            <div class="bar-chart">
              <div class="chart-wrapper">
                <canvas id="ageChartCanvas"></canvas>
              </div>
            </div>
          </div>
          <div v-else class="no-data">
            <p>暂无年龄分布数据</p>
          </div>
        </div>
      </div>

      <!-- 第一行第二列 - 核心图表区域 -->
      <div class="grid-item row-1 col-2 chart-grid-container">
        <div class="chart-left-column">
          <!-- 上：人员统计LED显示 -->
          <div class="led-stats-container">
            <h3 class="led-title">人员统计数据</h3>
            <div class="led-stats-grid">
              <div class="led-stat-item led-total">
                <span class="led-stat-label">总人数</span>
                <span class="led-stat-value">{{ personStats.total }}</span>
              </div>
              <div class="led-stat-item led-male">
                <span class="led-stat-label">男性</span>
                <span class="led-stat-value">{{ personStats.male }}</span>
              </div>
              <div class="led-stat-item led-female">
                <span class="led-stat-label">女性</span>
                <span class="led-stat-value">{{ personStats.female }}</span>
              </div>
              <div class="led-stat-item led-party">
                <span class="led-stat-label">党员</span>
                <span class="led-stat-value">{{ personStats.partyMember }}</span>
              </div>
            </div>
          </div>
          <!-- 在人员统计LED显示区域下方添加 -->
          <div class="led-stats-container">
            <h3 class="led-title">学历分布统计</h3>
            <div class="led-stats-grid">
              <div class="led-stat-item led-education-master">
                <span class="led-stat-label">硕士</span>
                <span class="led-stat-value">{{ personStats.education.master }}</span>
              </div>
              <div class="led-stat-item led-education-bachelor">
                <span class="led-stat-label">本科</span>
                <span class="led-stat-value">{{ personStats.education.bachelor }}</span>
              </div>
              <div class="led-stat-item led-education-college">
                <span class="led-stat-label">大专</span>
                <span class="led-stat-value">{{ personStats.education.college }}</span>
              </div>
              <div class="led-stat-item led-education-other">
                <span class="led-stat-label">高中及以下</span>
                <span class="led-stat-value">{{ personStats.education.highSchoolAndBelow }}</span>
              </div>
            </div>
          </div>

          <!-- 下：绩效数据LED显示 -->
          <div class="led-stats-container">
            <h3 class="led-title">绩效评分分布</h3>
            <div class="led-stats-grid1">
              <div class="led-stat-item led-performance-high">
                <span class="led-stat-label">60分及以上</span>
                <span class="led-stat-value">{{ originalChartData[0]?.value || 0 }}</span>
              </div>
              <div class="led-stat-item led-performance-medium">
                <span class="led-stat-label">0-60分</span>
                <span class="led-stat-value">{{ originalChartData[1]?.value || 0 }}</span>
              </div>
              <div class="led-stat-item led-performance-low">
                <span class="led-stat-label">0分及以下</span>
                <span class="led-stat-value">{{ originalChartData[2]?.value || 0 }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧列：占50%宽度，放置公司分布图表 -->
        <div class="chart-right-column">
          <div v-if="personChartData.length > 0" class="chart-container">
            <h3>人员公司分布统计</h3>
            <div class="pie-chart1">
              <div class="chart-wrapper1">
                <canvas id="personChartCanvas"></canvas>
              </div>
              <div class="chart-legend1">
                <div v-for="(item, index) in originalPersonChartData" :key="index" class="legend1-item">
                  <span class="legend1-color" :style="{
                    backgroundColor: personChartColors[index % personChartColors.length]
                  }"></span>
                  <span class="legend1-label">{{ item.label }} ({{ item.value }}人)</span>
                </div>
              </div>
            </div>
          </div>
          <div v-if="personChartData.length === 0" class="no-data">
            <p>暂无数据</p>
          </div>
        </div>
      </div>

      <!-- 第二行第一列 - 分为左右两个区域 -->
      <div class="grid-item row-2 col-1 split-container">
        <!-- 左半区域 - 工程巡检数据滚动表单 -->
        <div class="split-left">
          <div v-if="projectInspectionStats.length > 0" class="inspection-container">
            <div style="display: flex; justify-content: center; align-items: center;">
              <h3>工程巡检项目统计</h3>
            </div>
            <div class="scrollable-table" ref="inspectionTableContainer">
              <table class="inspection-table">
                <thead>
                <tr>
                  <th>项目名称</th>
                  <th>正常项</th>
                  <th>异常项</th>
                </tr>
                </thead>
                <tbody ref="tableBody" class="scroll-content">
                <tr v-for="(project, index) in doubledProjectData" :key="index">
                  <td>{{ project.name }}</td>
                  <td class="normal">{{ project.normalCount }}</td>
                  <td class="abnormal">{{ project.abnormalCount }}</td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div v-else class="no-data">
            <p>暂无工程巡检数据</p>
          </div>
        </div>

        <!-- 右半区域 - 社保状态饼图 -->
        <div class="split-right">
          <div class="social-security-chart-container">
            <h3 class="social-security-chart-title">社保状态分布统计</h3>
            <div class="social-security-chart-wrapper">
              <canvas id="socialSecurityChartCanvas"></canvas>
            </div>
            <!-- 新增社保状态图例 -->
            <div class="chart-legend1">
              <div v-for="(label, index) in socialSecurityData.labels" :key="index" class="legend2-item">
          <span class="legend2-color" :style="{
            backgroundColor: socialSecurityData.colors[index % socialSecurityData.colors.length]
          }"></span>
                <span class="legend1-label">{{ label }} ({{ socialSecurityData.data[index] }}人)</span>
              </div>
            </div>
          </div>
          <div v-if="socialSecurityData.labels.length === 0" class="no-data">
            <p>暂无社保状态数据</p>
          </div>
        </div>
      </div>

      <!-- 第二行第二列 - 采购系统数据 -->
      <div class="grid-item row-2 col-2" style="display: flex;">
        <!-- 70%宽度区域 - LED显示 -->
        <div style="width: 60%; padding: 5px; box-sizing: border-box;">
          <div class="led-container">
            <h3 class="led-title">各子公司杂支费用统计</h3>
            <div class="led-row" v-for="(item, index) in ledDisplayData" :key="index">
              <div class="led-cell">{{ item.company }}</div>
              <div class="led-cell">本月:¥{{ item.monthlyExpense.toLocaleString() }}</div>
              <div class="led-cell">本日:¥{{ item.dailyExpense.toLocaleString() }}</div>
            </div>
          </div>
        </div>

        <!-- 30%宽度区域 - 超支项目滚动表单 -->
        <div style="width: 40%; padding: 10px; box-sizing: border-box;">
          <div style="display: flex; justify-content: center; align-items: center;">
            <h3 style="color: #333333;text-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">项目超支情况</h3>
          </div>
          <div class="overspend-container">
            <div class="scrollable-overspend-table" ref="overspendTableContainer">
              <table class="overspend-table">
                <thead>
                <tr>
                  <th>项目名称</th>
                  <th>是否超支</th>
                </tr>
                </thead>
                <tbody ref="overspendTableBody" class="overspend-scroll-content">
                <tr v-for="(item, index) in doubledOverspendData" :key="index">
                  <td>{{ item.projectName }}</td>
                  <td :class="item.isOverspend ? 'overspend' : 'not-overspend'">
                    {{ item.isOverspend ? '是' : '否' }}
                  </td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div v-if="overspendData.length === 0" class="no-data">
            <p>暂无超支数据</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, nextTick, onBeforeUnmount, onUpdated, computed } from 'vue';
import type { Ref } from 'vue';
import { Chart, registerables } from 'chart.js';
import YidaService from '@/api/yida';
import type { FormInstance } from '@/types/yida';
import store from "@/store";
import { getFormattedTime, startTimeInterval, clearTimeInterval } from '@/utils/time-utils';
import {
  processPerformanceData,
  destroyChart
} from '@/utils/chart-utils';
import {
  createOrUpdatePersonChart,
  processPersonData,
  destroyPersonChart
} from '@/utils/chart-person';
import { processPersonStats } from '@/utils/chart-gender';
import {
  processStarData,
  createOrUpdateStarChart,
  destroyStarChart
} from '@/utils/chart-star';
import {
  processInspectionData,
  startScroll as startTableScroll
} from '@/utils/chart-table';
import { clearScrollInterval } from '@/utils/chart-table';
// 导入年龄分布相关工具函数
import {
  processAgeDistribution,
  createOrUpdateAgeChart,
  destroyAgeChart
} from '@/utils/chart-age';
// 导入社保状态相关工具函数
import {
  processSocialSecurityData,
  createOrUpdateSocialSecurityChart,
  destroySocialSecurityChart
} from '@/utils/chart-social-security';
// 导入LED显示相关工具函数
import { processLedData} from '@/utils/led-utils';
// 导入定时任务工具
import {schedulePeriodicTaskWithinRange, clearPeriodicTask } from '@/utils/schedule-utils';

// 注册 Chart.js 组件
Chart.register(...registerables);

// 状态管理 - 绩效相关
const loading = ref<boolean>(false);
const error = ref<boolean>(false);
const errorMessage = ref<string>('');
const formData = ref<FormInstance[]>([]);
const chartData = ref<any[]>([]);
const originalChartData = ref<any[]>([]);
let chartInstance: Chart | null = null;

// 人员公司分布相关状态
const personData = ref<FormInstance[]>([]);
const personChartData = ref<any[]>([]);
const originalPersonChartData = ref<any[]>([]);
const personChartColors = [
  '#36A2EB', '#FFCE56', '#FF6384', '#4BC0C0', '#9966FF',
  '#FF9F40', '#2DD4BF', '#6DD230', '#F957BA', '#B28DFF'
];
let personChartInstance: Chart | null = null;

// 年龄分布相关状态
const ageChartData = ref({
  labels: [] as string[],
  data: [] as number[]
});
let ageChartInstance: Chart | null = null;

// 社保状态相关状态
const socialSecurityData = ref({
  labels: [] as string[],
  data: [] as number[],
  colors: [] as string[]
});
let socialSecurityChartInstance: Chart | null = null;

// 人员统计数据（总人数、男、女、党员）
const personStats = ref({
  total: 0,
  male: 0,
  female: 0,
  partyMember: 0,
  education: {
    master: 0,
    bachelor: 0,
    college: 0,
    highSchoolAndBelow: 0
  }
});

// 星级分布相关状态
const qualityData = ref<FormInstance[]>([]);
const starChartData = ref({
  labels: [] as string[],
  datasets: [
    { label: '一星级', data: [] as number[], backgroundColor: '#FF6384' },
    { label: '二星级', data: [] as number[], backgroundColor: '#FF9F40' },
    { label: '三星级', data: [] as number[], backgroundColor: '#FFCE56' },
    { label: '四星级', data: [] as number[], backgroundColor: '#4BC0C0' },
    { label: '五星级', data: [] as number[], backgroundColor: '#36A2EB' }
  ]
});
let starChartInstance: Chart | null = null;

// 工程巡检数据相关状态
const inspectionData = ref<FormInstance[]>([]);
const projectInspectionStats = ref<Array<{
  name: string;
  normalCount: number;
  abnormalCount: number;
}>>([]);

// 采购系统数据相关状态
const supportData = ref<FormInstance[]>([]);
// 新增：采购系统当日数据状态
const supportDayData = ref<FormInstance[]>([]);

// LED显示数据
const ledDisplayData = ref<Array<{
  company: string;
  monthlyExpense: number;
  dailyExpense: number;
}>>([]);

// 超支项目相关状态
const overspendData = ref<Array<{
  projectName: string;
  isOverspend: boolean;
}>>([]);
const overspendTableBody = ref<HTMLElement | null>(null);
const overspendTableContainer = ref<HTMLElement | null>(null);
let overspendScrollInterval: number | null = null;
let isOverspendScrolling = ref(true);

// 无缝滚动相关状态
const tableBody = ref<HTMLElement | null>(null);
const inspectionTableContainer = ref<HTMLElement | null>(null);
const scrollSpeed = ref(60); // 滚动速度，数值越大越慢
let scrollInterval: number | null = null;
let isInspectionScrolling = ref(true);

// 复制数据用于无缝滚动（复制两份实现无缝效果）
const doubledProjectData = computed(() => [
  ...projectInspectionStats.value,
  ...projectInspectionStats.value,
  ...projectInspectionStats.value
]);

// 超支数据复制用于无缝滚动
const doubledOverspendData = computed(() => [
  ...overspendData.value,
  ...overspendData.value
]);

// 时间相关
const currentTime = ref<string>('');
let timeInterval: number | null = null;

// 定时刷新任务ID
let refreshTask: { startTimerId: number; intervalTimerId: number | null } | null = null;

// 统一错误处理函数
const handleError = (err: unknown, context: string) => {
  error.value = true;
  if (err instanceof Error) {
    errorMessage.value = `${context}: ${err.message}`;
  } else {
    errorMessage.value = `${context}: 发生未知错误 - ${String(err)}`;
  }
  console.error(`${context} 错误详情:`, err);
};

// 获取绩效系统表单数据
const fetchPerformanceData = async () => {
  try {
    loading.value = true;
    error.value = false;
    errorMessage.value = '';

    const response = await YidaService.searchPerformanceForms({
      formUuid: 'FORM-C30ABBE83AB54893B26522BF36301C1CT8A0'
    });

    if (typeof response !== 'object' || response === null) {
      throw new Error('接口返回格式异常，不是有效的JSON对象');
    }

    const rawData = Array.isArray(response.result?.instances)
        ? response.result.instances
        : Array.isArray(response.data)
            ? response.data
            : [];

    const formattedData = rawData.map(item => ({
      formInstId: item.formInstanceId || item.formInstId,
      createTime: item.createdTimeGMT || item.createTime,
      fields: item
    }));

    formData.value = formattedData;

    // 处理绩效数据
    const { chartData: processedChartData, originalChartData: processedOriginalData } =
        processPerformanceData(formattedData);
    chartData.value = processedChartData;
    originalChartData.value = processedOriginalData;

  } catch (err) {
    handleError(err, '获取绩效数据失败');
  } finally {
    loading.value = false;
  }
};

// 获取人员数据
const fetchPersonData = async () => {
  try {
    loading.value = true;
    error.value = false;
    errorMessage.value = '';

    const pageSize = 100;
    let currentPage = 1;
    let totalCount = 0;
    const allData: FormInstance[] = [];

    do {
      const response = await YidaService.searchPersonForms({
        currentPage,
        pageSize,
      });

      if (typeof response !== 'object' || response === null) {
        throw new Error('接口返回格式异常，不是有效的JSON对象');
      }

      if (currentPage === 1) {
        totalCount = response.totalCount || 0;
        console.log(`共发现${totalCount}条数据，开始分页获取...`);
      }

      const currentPageData = response.result?.instances || response.data || [];

      if (!Array.isArray(currentPageData)) {
        throw new Error(`第${currentPage}页数据不是有效数组`);
      }

      const formattedPageData = currentPageData.map((item: any) => ({
        formInstId: item.formInstId || item.formInstanceId,
        createTime: item.createTime || item.createdTimeGMT,
        fields: item.fields || item
      }));

      allData.push(...formattedPageData);
      currentPage++;

    } while (allData.length < totalCount);

    console.log('所有人员数据获取完成！总条数：', allData.length);
    personData.value = allData;
    return allData;

  } catch (err) {
    handleError(err, '获取人员数据失败');
    throw err;
  } finally {
    loading.value = false;
  }
};

// 获取品质系统数据（星级分布）
const fetchQualityData = async () => {
  try {
    loading.value = true;
    error.value = false;
    errorMessage.value = '';

    const pageSize = 100;
    let currentPage = 1;
    let totalCount = 0;
    const allData: FormInstance[] = [];

    do {
      const response = await YidaService.searchQualityForms({
        currentPage,
        pageSize,
      });

      console.log(`正在获取第${currentPage}页品质数据...`);

      if (typeof response !== 'object' || response === null) {
        throw new Error('接口返回格式异常，不是有效的JSON对象');
      }

      if (currentPage === 1) {
        totalCount = response.totalCount || 0;
        console.log(`共发现${totalCount}条品质数据，开始分页获取...`);
      }

      const currentPageData = response.result?.instances || response.data || [];

      if (!Array.isArray(currentPageData)) {
        throw new Error(`第${currentPage}页品质数据不是有效数组`);
      }

      const formattedPageData = currentPageData.map((item: any) => ({
        formInstId: item.formInstId || item.formInstanceId,
        createTime: item.createTime || item.createdTimeGMT,
        fields: item.fields || item
      }));

      allData.push(...formattedPageData);
      currentPage++;

    } while (allData.length < totalCount);

    console.log('所有品质数据获取完成！总条数：', allData.length);
    qualityData.value = allData;
    return allData;

  } catch (err) {
    handleError(err, '获取品质数据失败');
    throw err;
  } finally {
    loading.value = false;
  }
};

// 获取工程巡检数据
const fetchInspectionData = async () => {
  try {
    loading.value = true;
    error.value = false;
    errorMessage.value = '';

    const pageSize = 100;
    let currentPage = 1;
    let totalCount = 0;
    const allData: FormInstance[] = [];

    do {
      const response = await YidaService.searchInspectionForms({
        currentPage,
        pageSize,
      });

      console.log(`正在获取第${currentPage}页工程巡检数据...`);

      if (typeof response !== 'object' || response === null) {
        throw new Error('接口返回格式异常，不是有效的JSON对象');
      }

      if (currentPage === 1) {
        totalCount = response.totalCount || 0;
        console.log(`共发现${totalCount}条工程巡检数据，开始分页获取...`);
      }

      const currentPageData = response.result?.instances || response.data || [];

      if (!Array.isArray(currentPageData)) {
        throw new Error(`第${currentPage}页工程巡检数据不是有效数组`);
      }

      const formattedPageData = currentPageData.map((item: any) => ({
        formInstId: item.formInstId || item.formInstanceId,
        createTime: item.createTime || item.createdTimeGMT,
        fields: item.fields || item
      }));

      allData.push(...formattedPageData);
      currentPage++;

    } while (allData.length < totalCount && currentPage <= 10);

    console.log('所有工程巡检数据获取完成！总条数：', allData.length);
    inspectionData.value = allData;
    return allData;

  } catch (err) {
    handleError(err, '获取工程巡检数据失败');
    throw err;
  } finally {
    loading.value = false;
  }
};

// 获取采购系统数据
const fetchSupportData = async () => {
  try {
    loading.value = true;
    error.value = false;
    errorMessage.value = '';

    const pageSize = 100;
    let currentPage = 1;
    let totalCount = 0;
    const allData: FormInstance[] = [];

    do {
      const response = await YidaService.searchSupportForms({
        currentPage,
        pageSize,
        formUuid: 'FORM-7A6AA81F628840E5B3AC2059917D5885T6MS'
      });

      console.log(`正在获取第${currentPage}页采购系统数据...`);

      if (typeof response !== 'object' || response === null) {
        throw new Error('接口返回格式异常，不是有效的JSON对象');
      }

      if (currentPage === 1) {
        totalCount = response.totalCount || 0;
        console.log(`共发现${totalCount}条采购系统数据，开始分页获取...`);
      }

      const currentPageData = response.result?.instances || response.data || [];

      if (!Array.isArray(currentPageData)) {
        throw new Error(`第${currentPage}页采购系统数据不是有效数组`);
      }

      const formattedPageData = currentPageData.map((item: any) => ({
        formInstId: item.formInstId || item.formInstanceId,
        createTime: item.createTime || item.createdTimeGMT,
        fields: item.fields || item
      }));

      allData.push(...formattedPageData);
      currentPage++;

    } while (allData.length < totalCount && currentPage <= 10);

    console.log('所有采购系统数据获取完成！总条数：', allData.length);
    supportData.value = allData;
    return allData;

  } catch (err) {
    handleError(err, '获取采购系统数据失败');
    throw err;
  } finally {
    loading.value = false;
  }
};

// 获取采购系统当日数据
const fetchSupportDayData = async () => {
  try {
    loading.value = true;
    error.value = false;
    errorMessage.value = '';

    const response = await YidaService.searchSupportDayForms({
      formUuid: 'FORM-E4353F7849DC4292AA5F94FD7B247738W1J5'
    });

    if (typeof response !== 'object' || response === null) {
      throw new Error('接口返回格式异常，不是有效的JSON对象');
    }

    const rawData = Array.isArray(response.result?.instances)
        ? response.result.instances
        : Array.isArray(response.data)
            ? response.data
            : [];

    const formattedData = rawData.map(item => ({
      formInstId: item.formInstanceId || item.formInstId,
      createTime: item.createdTimeGMT || item.createTime,
      fields: item
    }));

    supportDayData.value = formattedData;
    return formattedData;

  } catch (err) {
    handleError(err, '获取采购系统当日数据失败');
  } finally {
    loading.value = false;
  }
};

// 处理超支数据
const processOverspendData = (data: FormInstance[]) => {
  const projectNames = [
    '龙锦c区',
    '丽景2期项目',
    '彭州市金隆苑小区项目',
    '彭州市圣德贤庭项目',
    '彭州市丽景小区项目',
    '技师学院2期',
    '彭州市丽航新居项目a'
  ];

  // 初始化所有项目为不超支
  const projectMap: Record<string, boolean> = {};
  projectNames.forEach(name => {
    projectMap[name] = false;
  });

  // 获取当前年月
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1; // 月份从0开始，+1转为实际月份

  // 处理实际数据，更新超支状态（仅处理当前月份数据）
  data.forEach(item => {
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

    const projectName = item.fields?.formData?.textField_md5aw0rj || '';
    const applyAmount = Number(item.fields?.formData?.numberField_md2vl5ha) || 0;
    const limitAmount = Number(item.fields?.formData?.numberField_mel4vx7z) || 0;

    if (projectNames.includes(projectName)) {
      projectMap[projectName] = applyAmount > limitAmount;
    }
  });

  // 转换为数组格式
  return projectNames.map(name => ({
    projectName: name,
    isOverspend: projectMap[name]
  }));
};

// 开始滚动函数
const startScroll = (
    containerRef: Ref<HTMLElement | null>,
    data: Ref<any[]>,
    speed: number,
    isScrolling: Ref<boolean>
) => {
  if (!containerRef.value || data.value.length === 0) return null;

  const container = containerRef.value;
  let currentScrollTop = 0;
  const scrollHeight = container.scrollHeight;
  const clientHeight = container.clientHeight;
  const originalHeight = scrollHeight / 3; // 原始数据高度（因为我们复制了3份）

  const interval = setInterval(() => {
    if (!isScrolling.value) return;

    if (currentScrollTop >= originalHeight) {
      container.scrollTop = 0;
      currentScrollTop = 0;
    } else {
      currentScrollTop += 1;
      container.scrollTop = currentScrollTop;
    }
  }, speed);

  return interval;
};

// 监听采购数据变化，更新LED显示和超支数据
watch(supportData, async (newVal) => {
  if (newVal.length > 0) {
    // 更新LED显示数据，传入当日数据
    ledDisplayData.value = processLedData(newVal, supportDayData.value);

    // 更新超支数据
    const processedOverspendData = processOverspendData(newVal);
    overspendData.value = processedOverspendData;
    nextTick(() => {
      if (overspendScrollInterval) clearScrollInterval(overspendScrollInterval);
      overspendScrollInterval = startScroll(
          overspendTableContainer,
          overspendData,
          scrollSpeed.value,
          isOverspendScrolling
      );
    });
  }
});

// 添加对supportDayData的监听，确保当日数据更新时也能刷新
watch(supportDayData, async () => {
  if (supportData.value.length > 0) {
    ledDisplayData.value = processLedData(supportData.value, supportDayData.value);
  }
});

// 监听人员数据变化，更新公司分布、统计数据、年龄分布和社保状态
watch(personData, async (newVal) => {
  if (newVal.length > 0) {
    // 处理公司分布数据
    const { chartData: processedPersonChartData, originalChartData: processedOriginalPersonData } =
        processPersonData(newVal);
    personChartData.value = processedPersonChartData;
    originalPersonChartData.value = processedOriginalPersonData;

    // 处理人员统计数据（总人数、性别、党员）
    const stats = processPersonStats(newVal);
    personStats.value = stats;

    // 处理年龄分布数据
    const ageData = processAgeDistribution(newVal);
    ageChartData.value = ageData;

    // 处理社保状态数据
    const socialData = processSocialSecurityData(newVal);
    socialSecurityData.value = socialData;
  }
});

// 监听年龄图表数据变化
watch(ageChartData, async (newVal) => {
  if (newVal.labels.length > 0) {
    await nextTick();
    ageChartInstance = await createOrUpdateAgeChart(newVal, ageChartInstance);
  }
});

// 监听社保状态数据变化
watch(socialSecurityData, async (newVal) => {
  if (newVal.labels.length > 0) {
    await nextTick();
    socialSecurityChartInstance = await createOrUpdateSocialSecurityChart(
        newVal,
        socialSecurityChartInstance
    );
  }
});

// 监听品质数据变化，更新星级分布图表
watch(qualityData, async (newVal) => {
  if (newVal.length > 0) {
    const processedData = processStarData(newVal);
    starChartData.value = processedData;
  }
});

// 监听工程巡检数据变化，更新项目统计并重启滚动
watch(inspectionData, (newVal) => {
  if (newVal.length > 0) {
    projectInspectionStats.value = processInspectionData(newVal);
    nextTick(() => {
      if (scrollInterval) clearScrollInterval(scrollInterval);
      // 使用chart-table.ts中的startScroll函数
      scrollInterval = startTableScroll(
          tableBody,  // 传入tbody元素引用而非容器
          projectInspectionStats,
          scrollSpeed,
          isInspectionScrolling
      );
    });
  }
});

// 监听星级图表数据变化
watch(starChartData, async (newVal) => {
  if (newVal.labels.length > 0) {
    await nextTick();
    starChartInstance = await createOrUpdateStarChart(newVal, starChartInstance);
  }
});

// 监听绩效图表数据变化
watch(chartData, async (newVal) => {
  if (newVal.length > 0) {
    await nextTick();
    // 绩效数据已改为LED显示，无需更新饼图
  }
});

// 监听人员公司图表数据变化
watch(personChartData, async (newVal) => {
  if (newVal.length > 0) {
    await nextTick();
    personChartInstance = await createOrUpdatePersonChart(newVal, personChartInstance);
  }
});

// 修改超支项目滚动逻辑
watch(overspendData, (newVal) => {
  if (newVal.length > 0) {
    nextTick(() => {
      if (overspendScrollInterval) clearScrollInterval(overspendScrollInterval);
      // 如果也想统一风格，可以为超支表格创建类似的滚动函数
      overspendScrollInterval = startTableScroll(
          overspendTableBody,  // 传入超支表格的tbody引用
          overspendData,
          scrollSpeed,
          isOverspendScrolling
      );
    });
  }
});

// 组件更新后检查图表状态
onUpdated(async () => {
  if (personChartData.value.length > 0 && !personChartInstance) {
    personChartInstance = await createOrUpdatePersonChart(personChartData.value, personChartInstance);
  }
  if (starChartData.value.labels.length > 0 && !starChartInstance) {
    starChartInstance = await createOrUpdateStarChart(starChartData.value, starChartInstance);
  }
  if (ageChartData.value.labels.length > 0 && !ageChartInstance) {
    ageChartInstance = await createOrUpdateAgeChart(ageChartData.value, ageChartInstance);
  }
  if (socialSecurityData.value.labels.length > 0 && !socialSecurityChartInstance) {
    socialSecurityChartInstance = await createOrUpdateSocialSecurityChart(
        socialSecurityData.value,
        socialSecurityChartInstance
    );
  }
});

// 刷新所有数据的函数
const refreshAllData = async () => {
  console.log('执行定时数据刷新...');
  try {
    // 刷新token
    await store.dispatch('user/refreshToken', { tokenType: 'yidaAccess' });

    if (!store.getters['user/yidaAccessToken']) {
      throw new Error('token刷新后为空，无法继续请求数据');
    }

    // 并行调用所有数据接口刷新数据
    await Promise.all([
      fetchPerformanceData(),
      fetchPersonData(),
      fetchQualityData(),
      fetchInspectionData(),
      fetchSupportData(),
      fetchSupportDayData()
    ]);

    console.log('定时数据刷新完成');
  } catch (err) {
    handleError(err, '定时刷新数据失败');
  }
};

// 组件挂载时初始化
onMounted(async () => {
  // 初始化时间显示
  timeInterval = startTimeInterval(() => {
    currentTime.value = getFormattedTime();
  });

  try {
    // 刷新token
    await store.dispatch('user/refreshToken', { tokenType: 'yidaAccess' });

    if (!store.getters['user/yidaAccessToken']) {
      throw new Error('token刷新后为空，无法继续请求数据');
    }

    // 并行调用数据接口
    await Promise.all([
      fetchPerformanceData(),
      fetchPersonData(),
      fetchQualityData(),
      fetchInspectionData(),
      fetchSupportData(),
      fetchSupportDayData()
    ]);

    console.log('绩效数据:', formData.value);
    console.log('人员数据:', personData.value);
    console.log('采购系统数据:', supportData.value);
    console.log('采购系统当日表单数据:', supportDayData.value);

    // 添加滚动控制事件
    document.getElementById('inspectionPause')?.addEventListener('click', () => {
      isInspectionScrolling.value = false;
    });
    document.getElementById('inspectionScroll')?.addEventListener('click', () => {
      isInspectionScrolling.value = true;
    });
    document.getElementById('overspendPause')?.addEventListener('click', () => {
      isOverspendScrolling.value = false;
    });
    document.getElementById('overspendScroll')?.addEventListener('click', () => {
      isOverspendScrolling.value = true;
    });

    // 设置每天8点开始，每小时刷新一次，18点停止
    refreshTask = schedulePeriodicTaskWithinRange(8, 18, 60, refreshAllData);
    console.log('已设置每天8点开始，每小时刷新一次数据，18点停止');

  } catch (err) {
    handleError(err, '初始化数据失败');
  }
});

// 组件卸载前清理资源
onBeforeUnmount(() => {
  // 清除时间定时器
  clearTimeInterval(timeInterval);

  // 清除滚动定时器
  clearScrollInterval(scrollInterval);
  clearScrollInterval(overspendScrollInterval);

  // 清除定时刷新任务
  if (refreshTask) {
    clearPeriodicTask(refreshTask);
  }

  // 销毁图表实例
  destroyChart(chartInstance);
  destroyPersonChart(personChartInstance);
  destroyStarChart(starChartInstance);
  destroyAgeChart(ageChartInstance);
  destroySocialSecurityChart(socialSecurityChartInstance);

  // 移除事件监听
  document.getElementById('inspectionPause')?.removeEventListener('click', () => {});
  document.getElementById('inspectionScroll')?.removeEventListener('click', () => {});
  document.getElementById('overspendPause')?.removeEventListener('click', () => {});
  document.getElementById('overspendScroll')?.removeEventListener('click', () => {});
});
</script>

<style scoped>
@import 'styles/app.css';
</style>