import type {
    StatAgentDayParams,
    StatAgentDay,
    TopStat,
    TopStatParams,
    DailyTopData,
    DailyTopDataParams,
    StatUserDay,
    StatUserDayParams,
    BetHistorySummaryData,
    BetHistorySummaryParams,
    BetHistory,
    BetHistoryParams,
    BetHistoryDetail,
    BetHistoryDetailParams
} from "@app/services/stats/types"

export type StatsStore = {
    agentDayStats: StatAgentDay | null
    agentDayStatsLoading: boolean
    getStatAgentDay: (data: StatAgentDayParams) => Promise<void>

    agentDayStatsAll: StatAgentDay | null
    agentDayStatsAllLoading: boolean
    getStatAgentDayAll: (data: StatAgentDayParams) => Promise<void>

    topStats: TopStat | null
    topStatLoading: boolean
    getTopStat: (data: TopStatParams) => Promise<void>

    dailyTopData: DailyTopData | null
    dailyTopDataLoading: boolean
    getDailyTopData: (data: DailyTopDataParams) => Promise<void>

    userDayStats: StatUserDay | null
    userDayStatsLoading: boolean
    getStatUserDay: (data: StatUserDayParams) => Promise<void>

    betHistorySummary: BetHistorySummaryData | null
    betHistorySummaryLoading: boolean
    getBetHistorySummary: (data: BetHistorySummaryParams) => Promise<void>

    betHistory: BetHistory | null
    betHistoryLoading: boolean
    getBetHistory: (data: BetHistoryParams) => Promise<void>

    betHistoryDetail: BetHistoryDetail | null
    betHistoryDetailLoading: boolean
    getBetHistoryDetail: (data: BetHistoryDetailParams) => Promise<void>
}