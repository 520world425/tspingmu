// src/store/modules/user.ts
import type { Module } from 'vuex';
import type { RootState } from '../index';
import YidaService from '@/api/yida';

interface UserState {
    yidaAccessToken: string | null;
    tokenErrorCb: Record<string, Function>;
}

const user: Module<UserState, RootState> = {
    namespaced: true,
    state: {
        yidaAccessToken: null,
        tokenErrorCb: {}
    },
    getters: {
        yidaAccessToken: (state) => state.yidaAccessToken
    },
    mutations: {
        SET_YIDA_ACCESS_TOKEN(state, token: string | null) {
            // console.log('执行 SET_YIDA_ACCESS_TOKEN，token值:', token); // 新增日志
            state.yidaAccessToken = token; // 关键：确保状态被正确赋值
            console.log('Token已更新:', state.yidaAccessToken);
            // console.log('yidaAccessToken',state.yidaAccessToken)
        },
        SET_TOKEN_ERROR_CB(state, { tokenType, errCb }: { tokenType: string; errCb: Function }) {
            state.tokenErrorCb[tokenType] = errCb;
        }
    },
    actions: {
        async refreshToken({ commit }, { tokenType }: { tokenType: string }) {
            try {
                // console.log('开始调用 getAccessToken 接口');
                const response = await YidaService.getAccessToken({
                    appKey: 'dingjrde52wlouzhbfyu', // 正确的appKey
                    appSecret: 'Y-GkzrEAA3UTTaVpky9Uc0P0cruSS_VDkHKBR9fNMODtugr3GhmAgmKI1Tel54d6', // 正确的appSecret
                    grantType: 'client_credentials'
                });
                // console.log('getAccessToken 接口响应:', response);

                // 修复判断逻辑：接口返回 accessToken 即视为成功（无需依赖 errcode）
                if (!response.accessToken) {
                    throw new Error(`令牌获取失败: ${response.errmsg || '接口未返回 accessToken'}`);
                }

                // 存储 token 到 Vuex
                commit('SET_YIDA_ACCESS_TOKEN', response.accessToken);
                // console.log('token 已存储到 Vuex:', response.accessToken);

            } catch (error) {
                console.error('刷新 token 失败:', error);
                commit('SET_YIDA_ACCESS_TOKEN', null); // 失败时清空 token
                throw error; // 抛出错误，让上层组件捕获
            }
        }
    }
};

export default user;