// src/utils/request.ts
import axios, { type AxiosRequestConfig, type AxiosInstance, type AxiosResponse, type AxiosError } from 'axios';

// 创建 Axios 实例（使用 Axios 内部配置类型）
const service: AxiosInstance = axios.create({
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json;charset=utf-8'
    }
});

// 请求拦截器（适配 InternalAxiosRequestConfig 类型）
service.interceptors.request.use(
    (config: AxiosRequestConfig) => {
        // console.log('请求路径:', config.url); // 打印请求路径
        // console.log('请求参数:', config.data || config.params); // 打印参数
        // 可添加全局请求头（如 token）
        return config as any; // 临时类型断言，兼容 Axios 内部类型
    },
    (error: AxiosError) => {
        console.error('请求拦截器错误:', error);
        return Promise.reject(error);
    }
);

// 响应拦截器（返回数据体而非完整响应）
service.interceptors.response.use(
    (response: AxiosResponse) => {
        // 仅返回响应数据体（根据后端实际结构调整）
        return response.data;
    },
    (error: AxiosError) => {
        console.error('响应拦截器错误:', error);
        return Promise.reject(error);
    }
);

// 封装 POST 请求（明确返回类型为 T）
export const postData = async <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    const response = await service.post<T>(url, data, config);
    return response as unknown as T; // 断言响应数据为 T 类型
};

// 封装 GET 请求
export const get = async <T = any>(url: string, params?: any, config?: AxiosRequestConfig): Promise<T> => {
    const response = await service.get<T>(url, { params, ...config });
    return response as unknown as T; // 断言响应数据为 T 类型
};

// 导出请求方法
const request = {
    postData,
    get,
    request: service.request
};

export default request;