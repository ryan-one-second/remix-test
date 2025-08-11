import type { WalletMode } from "@app/services/types"

export interface AgentInfoParams {
    targetAgentId?: string
}

export interface AgentInfo {
    agentid: string
    agentTree: string
    walletMode: WalletMode
    callbackUrl: string
    nick: string
    percent_r: number
    apiToken: string
    regDate: string
    lastDate: string | null

    agentCurrency: {
        balance: number
        currency: string
    }[],

    userCurrency: {
        balance: string | null
        currency: string
        totalUserCount: number
    }[],

    subordinateAgentCurrency: {
        balance: string | null
        currency: string
        totalAgentCount: number
    }[],
}

export type AgentStatus = 'used' | 'stop' | 'remove' | 'wait' | 'reg'

export interface AgentBasicInfo {
    agentid: string
    operator_tree: string
    status: AgentStatus
    reg_date: string
    last_date: string | null
}

export interface AgentList {
    operators: AgentBasicInfo[]
}

export interface UsersParams {
    targetAgentId: string
    currency: string
    search: string
    find: string
    page: number
    pageSize: number
}

export interface User {
    id: number
    username: string
    userid: string
    agentid: string
    agent_tree: string
    nick: string | null
    currency: string
    balance: number
    balance_version: number
    reg_time: string
    last_time: string
    last_game: string
    last_vendor: string
    vendor_token: string
    type: string
    topline: string
}

export interface Users {
    users: User[]
    maxCount: number
}

export interface UpdatePasswordParams {
    agentId: string
    password: string
}

export interface CreateAgentParams {
    newAgentId: string
    password: string
    nick: string
    percent_r: number | null
    currencyList: string[]
}

export interface RemoveAgentParams {
    targetAgentId: string
}

export interface UpdateInfoParams {
    nick?: string
    wallet_mode?: WalletMode
    api_token_change?: boolean
    callback_url?: string
}

export interface UpdateInfoData {
    new_api_token?: string
}