import API from "@app/enums/api";

export const MAIN_API = {
    AGENT: {
        [API.GET_INFO]: "/public/v1/getInfo",
        [API.GET_AGENT_LIST]: "/public/v1/getAgentList",
        [API.GET_USERS]: "/public/v1/getUsers",
        [API.UPDATE_PASSWORD]: "/public/v1/updatePassword",
        [API.CREATE_AGENT]: "/public/v1/createAgent",
        [API.REMOVE_AGENT]: "/public/v1/removeAgent",
        [API.UPDATE_INFO]: "/public/v1/updateInfo",
    },

    AUTH: {
        [API.LOGIN]: "/agent/login",
        [API.GET_LOGIN_HISTORY]: "/public/v1/getLoginAttempts",
    },

    GAME: {
        [API.GET_GAME_FILTER_OPTIONS]: "/public/v1/getLimitList",
        [API.GET_GAME_LIST]: "/public/v1/getGameList",
        [API.GET_GAME_TYPE_SPECIFIC_SETTINGS]: "/public/v1/getAgentGameTypeLimit",
        [API.GET_SUB_TYPE_SPECIFIC_SETTINGS]: "/public/v1/getAgentSubTypeLimit",
        [API.GET_BRAND_SPECIFIC_SETTINGS]: "/public/v1/getAgentBrandLimit",
        [API.GET_GAME_SPECIFIC_SETTINGS]: "/public/v1/getGameLimit",
        [API.UPDATE_GAME_TYPE_SPECIFIC_SETTINGS]: "/public/v1/updateGameTypeLimit",
        [API.UPDATE_SUB_TYPE_SPECIFIC_SETTINGS]: "/public/v1/updateSubTypeLimit",
        [API.UPDATE_BRAND_SPECIFIC_SETTINGS]: "/public/v1/updateBrandLimit",
        [API.UPDATE_GAME_SPECIFIC_SETTINGS]: "/public/v1/updateGameLimit",
    },

    CUSTOMER_SUPPORT: {
        [API.GET_HELP]: "/public/v1/getHelp",
        [API.SAVE_HELP]: "/public/v1/saveHelp",
    },

    STATS: {
        [API.GET_STAT_AGENT_DAY]: "/public/v1/getStatAgentDay",
        [API.GET_STAT_USER_DAY]: "/public/v1/getStatUserDay",
        [API.GET_TOP_STAT]: "/public/v1/getTopStat",
        [API.GET_DAILY_TOP_DATA]: "/public/v1/getDailyTopData",
        [API.GET_BET_HISTORY]: "/public/v1/getBetHistory",
        [API.GET_BET_HISTORY_SUMMARY]: "/public/v1/getBetHistorySummary",
        [API.GET_BET_HISTORY_DETAIL]: "/public/v1/getBetHistoryDetail",
    },

    TRANSACTION: {
        [API.GET_TRANSACTIONS]: "/public/v1/getTransaction",
        [API.GET_BALANCE_GIVE_LOG]: "/public/v1/getBalanceGiveLog",
        [API.GIVE_BALANCE]: "/public/v1/giveBalance",
        [API.RECHARGE_REQUEST]: "/public/v1/requestBalance",
        [API.GET_CHARGING_RECORDS]: "/public/v1/getAgentChange",
        [API.APPROVE_RECHARGE_REQUEST]: "/public/v1/approveRechargeRequest",
        [API.DECLINE_RECHARGE_REQUEST]: "/public/v1/declineRechargeRequest",
        [API.GET_RECHARGE_REQUEST]: "/public/v1/getRechargeRequests",
    },
} as const;

export const NEXT_API = {
    AGENT: {
        [API.GET_INFO]: "/v1/agent/get-agent-info",
        [API.GET_AGENT_LIST]: "/v1/agent/get-agent-list",
        [API.GET_USERS]: "/v1/agent/get-users",
        [API.UPDATE_PASSWORD]: "/v1/agent/update-password",
        [API.CREATE_AGENT]: "/v1/agent/create-agent",
        [API.REMOVE_AGENT]: "/v1/agent/remove-agent",
        [API.UPDATE_INFO]: "/v1/agent/update-info",
    },

    AUTH: {
        [API.LOGIN]: "/auth/login",
        [API.GET_LOGIN_HISTORY]: "/auth/get-login-history",
    },

    GAME: {
        [API.GET_GAME_FILTER_OPTIONS]: "/v1/game/get-game-filter-options",
        [API.GET_GAME_LIST]: "/v1/game/get-game-list",
        [API.GET_GAME_TYPE_SPECIFIC_SETTINGS]:
            "/v1/game/get-game-type-specific-settings",
        [API.GET_SUB_TYPE_SPECIFIC_SETTINGS]:
            "/v1/game/get-sub-type-specific-settings",
        [API.GET_BRAND_SPECIFIC_SETTINGS]: "/v1/game/get-brand-specific-settings",
        [API.GET_GAME_SPECIFIC_SETTINGS]: "/v1/game/get-game-specific-settings",
        [API.UPDATE_GAME_TYPE_SPECIFIC_SETTINGS]:
            "/v1/game/update-game-type-specific-settings",
        [API.UPDATE_SUB_TYPE_SPECIFIC_SETTINGS]:
            "/v1/game/update-sub-type-specific-settings",
        [API.UPDATE_BRAND_SPECIFIC_SETTINGS]:
            "/v1/game/update-brand-specific-settings",
        [API.UPDATE_GAME_SPECIFIC_SETTINGS]:
            "/v1/game/update-game-specific-settings",
    },

    CUSTOMER_SUPPORT: {
        [API.GET_HELP]: "/v1/customer-support/get-help",
        [API.SAVE_HELP]: "/v1/customer-support/save-help",
    },

    STATS: {
        [API.GET_STAT_AGENT_DAY]: "/v1/stats/get-stat-agent-day",
        [API.GET_STAT_USER_DAY]: "/v1/stats/get-stat-user-day",
        [API.GET_TOP_STAT]: "/v1/stats/get-top-stat",
        [API.GET_DAILY_TOP_DATA]: "/v1/stats/get-daily-top-data",
        [API.GET_BET_HISTORY]: "/v1/stats/get-bet-history",
        [API.GET_BET_HISTORY_SUMMARY]: "/v1/stats/get-bet-history-summary",
        [API.GET_BET_HISTORY_DETAIL]: "/v1/stats/get-bet-history-detail",
    },

    TRANSACTION: {
        [API.GET_TRANSACTIONS]: "/v1/transaction/get-transactions",
        [API.GET_BALANCE_GIVE_LOG]: "/v1/transaction/get-balance-give-log",
        [API.GIVE_BALANCE]: "/v1/transaction/give-balance",
        [API.RECHARGE_REQUEST]: "/v1/transaction/recharge-request",
        [API.GET_CHARGING_RECORDS]: "/v1/transaction/get-charging-records",
        [API.APPROVE_RECHARGE_REQUEST]: "/v1/transaction/approve-recharge-request",
        [API.DECLINE_RECHARGE_REQUEST]: "/v1/transaction/decline-recharge-request",
        [API.GET_RECHARGE_REQUEST]: "/v1/transaction/get-recharge-request",
    },
} as const;

export const ERROR_RESPONSE = {
    status: "error",
    message: "Internal server error",
} as const;
