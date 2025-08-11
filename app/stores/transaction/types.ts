import type {
    BalanceGiveLog,
    BalanceGiveLogParams,
    ChargingRecords,
    ChargingRecordParams,
    GiveBalanceParams,
    RechargeRequestApprovalParams,
    RechargeRequestParams,
    Transactions,
    TransactionsParams,
    RechargeRequests,
} from "@app/services/transaction/types"
import type { ApiResponse } from "@app/services/types"

export type TransactionStore = {
    transactions: Transactions | null
    transactionsLoading: boolean
    getTransactions: (data: TransactionsParams) => Promise<void>

    balanceGiveLog: BalanceGiveLog | null
    balanceGiveLogLoading: boolean
    getBalanceGiveLog: (data: BalanceGiveLogParams) => Promise<void>

    giveBalanceLoading: boolean
    giveBalance: (data: GiveBalanceParams) => Promise<boolean>

    rechargeRequests: RechargeRequests | null
    rechargeRequestLoading: boolean
    approveRechargeRequestLoading: boolean
    declineRechargeRequestLoading: boolean
    rechargeRequest: (data: RechargeRequestParams) => Promise<void>
    getRechargeRequest: () => Promise<void>
    approveRechargeRequest: (data: RechargeRequestApprovalParams) => Promise<ApiResponse>
    declineRechargeRequest: (data: RechargeRequestApprovalParams) => Promise<void>

    chargingRecords: ChargingRecords | null
    chargingRecordsLoading: boolean
    getChargingRecords: (data: ChargingRecordParams) => Promise<void>
}