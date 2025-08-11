export interface LoginParams {
    agentId: string
    password: string
    ip: string
    browser: string
    os: string
}

export interface LoginData {
    session: string | null
    agentId: string
    nick: string | null
}

export interface LoginHistoryParams {
    targetAgentId: string
    startDate: string
    endDate: string
    page: number
    pageSize: number
}

export interface LoginLog {
    ip: string
    browser: string
    os: string
    id: string
    status: string
    regDate: string
}

export interface LoginHistory {
    logs: LoginLog[]
    maxCount: number
}