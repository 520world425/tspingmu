// src/store/index.ts
import { createStore } from 'vuex';
import user from './modules/user';

// 全局状态类型
export interface RootState {
    user: {
        yidaAccessToken: string | null;
        tokenErrorCb: Record<string, Function>;
    };
}

// 创建 store
const store = createStore<RootState>({
    modules: {
        user
    }
});

export default store;