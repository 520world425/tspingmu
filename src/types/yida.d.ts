/** 表单实例数据结构（宜搭返回的单条表单数据） */
export interface FormInstance {
    formInstId: string; // 表单实例ID
    createTime: string; // 创建时间
    fields: Record<string, any>; // 表单字段数据（如输入框、下拉框等内容）
    [key: string]: any; // 允许其他未知字段（如更新时间、状态等）
}

/** 表单实例搜索接口的响应数据体（result 内容） */
export interface FormInstancesResult {
    instances: FormInstance[]; // 表单实例数组（核心数据）
    totalCount: number; // 总记录数（用于分页）
    [key: string]: any; // 允许其他字段（如分页信息）
}

/** 宜搭API通用响应类型（适配实际接口返回格式） */
export interface YidaResponse<T = any> {
    code: string | number; // 状态码（如 '0' 或 0 表示成功，其他表示错误）
    message?: string; // 错误信息（失败时返回）
    result?: T; // 响应数据主体（成功时返回，类型由泛型指定）
    success?: boolean; // 可选：是否成功（部分接口可能返回）
    [key: string]: any; // 兼容其他未知字段
}

/** 表单实例搜索参数类型（请求时传入的参数） */
export interface FormInstancePerformance {
    formUuid: string; // 表单唯一标识（必须，指定要查询的表单）
    currentPage?: number; // 页码（默认1）
    pageSize?: number; // 每页条数（默认100）
    [key: string]: any; // 其他动态筛选条件（如状态、时间范围等）
}

/** 附件临时URL响应数据结构 */
export interface TemporaryUrlResponse {
    url: string; // 临时访问地址
    expiredTime: string; // 过期时间（如 '2024-12-31T23:59:59'）
    [key: string]: any; // 允许其他字段（如文件ID）
}

/** 错误回调函数类型（Token失效等场景使用） */
export type ErrorCallback = (error?: any) => void;