import { ApiStatusCode } from "@app/enums/status-code";

export interface ApiResponse<T = unknown> {
    status: ApiStatusCode;
    message?: string;
    data?: T;
    type?: "json" | "text" | "csv";
}

export interface IServicePostParams {
    url: string;
    data?: any;
    config?: any;
}

export const WALLET_MODE_OPTIONS = ["transfer", "seamless"] as const;
export type WalletMode = (typeof WALLET_MODE_OPTIONS)[number];

export type LogAgentBalance =
    | "agent_give_balance"
    | "agent_take_balance"
    | "admin_give_balance"
    | "balance_charge_apply"
    | "balance_charge_cancel"
    | "balance_charge_wait"
    | "balance_charge_success"
    | "admin_buy_balance"
    | "admin_cancel_win"
    | "admin_cancel_lose"
    | "admin_end_win"
    | "admin_end_lose"
    | "user_in_game"
    | "user_out_game"
    | "user_out_game_all";

export const AGENT_RECHARGE_REQUEST_STATUS = [
    "reg",
    "remove",
    "proceed",
    "complete",
] as const;

export type AgentRechargeRequestStatus = (typeof AGENT_RECHARGE_REQUEST_STATUS)[number];


const helpRequestStatusValue = [
    "reg",
    "remove",
    "progress",
    "complete",
] as const;

export type HelpStatus = (typeof helpRequestStatusValue)[number];