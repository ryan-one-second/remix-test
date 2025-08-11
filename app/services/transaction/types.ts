import type { ApiStatusCode } from "@app/enums/status-code"
import type { AgentRechargeRequestStatus, LogAgentBalance } from "../types"

export interface TransactionsParams {
    agentid: string
    startDate?: string
    endDate?: string
    page?: number
    pageSize?: number
}

export interface Transaction {
    balance: number
    agentid: string
    log_type: LogAgentBalance
    currency: string
    date: string
    amount: number
    after_balance: number
    targetid: string
}

export interface Transactions {
    transactions: Transaction[],
    maxCount: number
}

export interface BalanceGiveLogParams {
    agentid: string
    targetAgentId: string
    begin: string
    end: string
    page?: number
    pageSize?: number
}

export interface GiveLog {
    id: number
    log_type: LogAgentBalance
    topline: string
    agentid: string
    currency: string
    agent_tree: string
    amount: number
    after_balance: number
    receipt: string | null
    target_id: string
    ms: string | null
    timestamp: string
}

export interface BalanceGiveLog {
    log: GiveLog[]
    maxCount: number
}

export interface GiveBalanceParams {
    targetAgentId: string
    currency: string | null
    balance: number | null
    code: string
}

export interface RechargeRequestParams {
    chargeAmount: number | null
    code: string
    currency: string
    depositName: string
}

export interface RechargeRequestApprovalParams {
    requestId: number
    code: string
}

export interface RechargeRequestApprovalResponse {
    status: ApiStatusCode;
    message: string;
}

export interface ChargingRecordParams {
    page: number;
    pageSize: number;
    startDate?: string;
    endDate?: string;
    status?: AgentRechargeRequestStatus | ''
    isSubordinate: boolean;
}

export interface ChargingRecordData {
    after_balance: number // 0;
    agent_tree: string // "testtg|branch123";
    agentid: string // "branch123";
    amount: number // 2345;
    bank_owner: string // "branch123";
    code: string // "20250510030656361";
    currency: string // "KRW";
    del: boolean // false;
    id: number // 167;
    parent_agentid: string // "testtg";
    read: boolean // false;
    reg_date: string // "2025-05-10T03:06:57.442Z";
    set_date: string | null // null;
    status: AgentRechargeRequestStatus // "reg";
    topline: string // "topgaming";
    type: string // "deposit";
}

export interface ChargingRecords {
    logs: ChargingRecordData[]
    maxCount: number
}

export interface RechargeRequests {
    requests: {
        requestId: number
        requestingAgentId: string
        agentTree: string
        parentAgentId: string
        currency: string
        amount: number
        regDate: string
        status: AgentRechargeRequestStatus
        code: string
    }[]
}