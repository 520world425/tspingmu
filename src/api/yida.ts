import { YIDA_CONFIG } from '@/config/yidaApp';
import request from '@/utils/request';
import store from '@/store';
import type { YidaResponse, FormInstancePerformance, TemporaryUrlResponse, ErrorCallback } from '@/types/yida';

let prefixApi = '';
class YidaService {
    private static instance: YidaService;

    private constructor() {}

    public static getInstance(): YidaService {
        if (!YidaService.instance) {
            YidaService.instance = new YidaService();
        }
        return YidaService.instance;
    }

    /**
     * 获取宜搭访问令牌
     */
    public async getAccessToken(data: any): Promise<YidaResponse> {
        const requestUrl = `${prefixApi}${YIDA_CONFIG.API_ENDPOINTS.ACCESS_TOKEN}`;
        console.log('getAccessToken 请求的 URL：', requestUrl);
        return request.postData(
            requestUrl,
            data
        );
    }

    /**
     * 绩效系统表单实例搜索（基于PERFORMANCE配置）
     */
    public async searchPerformanceForms(
        data: Partial<FormInstancePerformance>,
        config?: any,
        errCb?: ErrorCallback
    ): Promise<YidaResponse> {
        try {
            return await request.postData(
                YIDA_CONFIG.API_ENDPOINTS.FORM_INSTANCES,
                {
                    // 使用绩效系统的配置
                    appType: YIDA_CONFIG.PERFORMANCE.APP_TYPE,
                    systemToken: YIDA_CONFIG.PERFORMANCE.SYSTEM_TOKEN,
                    ...YIDA_CONFIG.COMMON_PARAMS,
                    ...data
                },
                {
                    headers: this.getAuthHeaders(),
                    ...config
                }
            );
        } catch (error: any) {
            return this.handleAuthError(error, errCb);
        }
    }

    /**
     * 人事系统表单实例搜索
     */
    public async searchPersonForms(
        data: Partial<FormInstancePerformance>,
        config?: any,
        errCb?: ErrorCallback
    ): Promise<YidaResponse> {
        try {
            return await request.postData(
                YIDA_CONFIG.API_ENDPOINTS.FORM_INSTANCES,
                {
                    // 使用新应用的配置
                    appType: YIDA_CONFIG.PERSON.APP_TYPE,
                    systemToken: YIDA_CONFIG.PERSON.SYSTEM_TOKEN,
                    ...YIDA_CONFIG.COMMON_PARAMS,
                    // 默认使用指定的formUuid，也允许通过data覆盖
                    formUuid: 'FORM-A0134760F42D4B99A32AAC148360926CUPIQ',
                    ...data
                },
                {
                    headers: this.getAuthHeaders(),
                    ...config
                }
            );
        } catch (error: any) {
            return this.handleAuthError(error, errCb);
        }
    }
    /**
     * 品质安全系统表单实例搜索
     */
    public async searchQualityForms(
        data: Partial<FormInstancePerformance>,
        config?: any,
        errCb?: ErrorCallback
    ): Promise<YidaResponse> {
        try {
            return await request.postData(
                YIDA_CONFIG.API_ENDPOINTS.FORM_INSTANCES,
                {
                    // 使用新应用的配置
                    appType: YIDA_CONFIG.QUALITY.APP_TYPE,
                    systemToken: YIDA_CONFIG.QUALITY.SYSTEM_TOKEN,
                    ...YIDA_CONFIG.COMMON_PARAMS,
                    // 默认使用指定的formUuid，也允许通过data覆盖
                    formUuid: 'FORM-0837B02835A64093A6ABFDDAA1FDFF31LD8J',
                    ...data
                },
                {
                    headers: this.getAuthHeaders(),
                    ...config
                }
            );
        } catch (error: any) {
            return this.handleAuthError(error, errCb);
        }
    }
    /**
     * 工程巡检系统表单实例搜索
     */
    public async searchInspectionForms(
        data: Partial<FormInstancePerformance>,
        config?: any,
        errCb?: ErrorCallback
    ): Promise<YidaResponse> {
        try {
            return await request.postData(
                YIDA_CONFIG.API_ENDPOINTS.FORM_INSTANCES,
                {
                    // 使用新应用的配置
                    appType: YIDA_CONFIG.INSPECTION.APP_TYPE,
                    systemToken: YIDA_CONFIG.INSPECTION.SYSTEM_TOKEN,
                    ...YIDA_CONFIG.COMMON_PARAMS,
                    // 默认使用指定的formUuid，也允许通过data覆盖
                    formUuid: 'FORM-735D4C5E65AD4F9B995EF5C8B556D8C447EK',
                    ...data
                },
                {
                    headers: this.getAuthHeaders(),
                    ...config
                }
            );
        } catch (error: any) {
            return this.handleAuthError(error, errCb);
        }
    }
    /**
     * 采购系统当月表单实例搜索
     */
    public async searchSupportForms(
        data: Partial<FormInstancePerformance>,
        config?: any,
        errCb?: ErrorCallback
    ): Promise<YidaResponse> {
        try {
            return await request.postData(
                YIDA_CONFIG.API_ENDPOINTS.FORM_INSTANCES,
                {
                    // 使用新应用的配置
                    appType: YIDA_CONFIG.SUPPORT.APP_TYPE,
                    systemToken: YIDA_CONFIG.SUPPORT.SYSTEM_TOKEN,
                    ...YIDA_CONFIG.COMMON_PARAMS,
                    // 默认使用指定的formUuid，也允许通过data覆盖
                    formUuid: 'FORM-7A6AA81F628840E5B3AC2059917D5885T6MS',
                    ...data
                },
                {
                    headers: this.getAuthHeaders(),
                    ...config
                }
            );
        } catch (error: any) {
            return this.handleAuthError(error, errCb);
        }
    }
    /**
     * 采购系统当日表单实例搜索
     */
    public async searchSupportDayForms(
        data: Partial<FormInstancePerformance>,
        config?: any,
        errCb?: ErrorCallback
    ): Promise<YidaResponse> {
        try {
            return await request.postData(
                YIDA_CONFIG.API_ENDPOINTS.FORM_INSTANCES,
                {
                    // 使用新应用的配置
                    appType: YIDA_CONFIG.SUPPORT.APP_TYPE,
                    systemToken: YIDA_CONFIG.SUPPORT.SYSTEM_TOKEN,
                    ...YIDA_CONFIG.COMMON_PARAMS,
                    // 默认使用指定的formUuid，也允许通过data覆盖
                    formUuid: 'FORM-E4353F7849DC4292AA5F94FD7B247738W1J5',
                    ...data
                },
                {
                    headers: this.getAuthHeaders(),
                    ...config
                }
            );
        } catch (error: any) {
            return this.handleAuthError(error, errCb);
        }
    }

    /**
     * 获取宜搭附件临时免登地址（基于绩效系统）
     */
    public async getTemporaryUrls(
        data: any,
        config?: any
    ): Promise<YidaResponse<TemporaryUrlResponse[]>> {
        return request.get(
            `${YIDA_CONFIG.API_ENDPOINTS.TEMPORARY_URLS}/${YIDA_CONFIG.PERFORMANCE.APP_TYPE}`,
            {
                systemToken: YIDA_CONFIG.PERFORMANCE.SYSTEM_TOKEN,
                ...YIDA_CONFIG.COMMON_PARAMS,
                ...data
            },
            {
                headers: this.getAuthHeaders(),
                ...config
            }
        );
    }

    private getAuthHeaders() {
        const token = store.getters['user/yidaAccessToken'];
        console.log('当前 accessToken:', token); // 确认 token 不为 null/undefined
        if (!token) {
            console.warn('Token为空，可能导致接口权限错误');
        }
        return { 'x-acs-dingtalk-access-token': token };
    }

    private handleAuthError(error: any, errCb?: ErrorCallback): never {
        const { code, errcode, errmsg } = error.response?.data || {};
        // 处理路径错误（404）
        if (errcode === 404) {
            console.error('API路径错误:', errmsg);
            throw new Error(`接口不存在: ${errmsg}`);
        }
        // 处理认证错误
        if (code === 'InvalidAuthentication' || errcode === 401) {
            if (typeof errCb === 'function') {
                store.commit('user/SET_TOKEN_ERROR_CB', {
                    tokenType: 'yidaAccess',
                    errCb
                });
            }
            store.dispatch('user/refreshToken', { tokenType: 'yidaAccess' });
        }
        throw error;
    }
}

export default YidaService.getInstance();