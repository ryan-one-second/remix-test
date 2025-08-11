import type { AxiosInstance } from "axios";
import type { ApiResponse } from "../types";
import { MAIN_API } from "../api";
import { handleErrorResponse } from "@app/utils/response";
import type {
  BalanceGiveLogParams,
  BalanceGiveLog,
  Transactions,
  TransactionsParams,
  GiveBalanceParams,
  RechargeRequestParams,
  ChargingRecordParams,
  ChargingRecords,
  RechargeRequestApprovalParams,
  RechargeRequests,
} from "./types";
import { signOut } from "@app/utils/signOut";
import { ApiStatusCode } from "@app/enums/status-code";

export class TransactionService {
  constructor(private client: AxiosInstance) { }

  public async getTransactions(params: TransactionsParams): Promise<ApiResponse<Transactions>> {
    const response = await this.client.post<ApiResponse<Transactions>>(
      MAIN_API.TRANSACTION.GET_TRANSACTIONS,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async getBalanceGiveLog(params: BalanceGiveLogParams): Promise<ApiResponse<BalanceGiveLog>> {
    const response = await this.client.post<ApiResponse<BalanceGiveLog>>(
      MAIN_API.TRANSACTION.GET_BALANCE_GIVE_LOG,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async giveBalance(params: GiveBalanceParams): Promise<ApiResponse> {
    const response = await this.client.post<ApiResponse>(
      MAIN_API.TRANSACTION.GIVE_BALANCE,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async rechargeRequest(params: RechargeRequestParams): Promise<ApiResponse> {
    const response = await this.client.post<ApiResponse>(
      MAIN_API.TRANSACTION.RECHARGE_REQUEST,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async getChargingRecords(params: ChargingRecordParams): Promise<ApiResponse<ChargingRecords>> {
    try {
      const response = await this.client.post<ApiResponse<ChargingRecords>>(MAIN_API.TRANSACTION.GET_CHARGING_RECORDS, params);

      if (response.data.status === ApiStatusCode.Unauthorized) {
        await signOut()
        return Promise.reject(new Error('Unauthorized'))
      }

      if (response.data.status !== ApiStatusCode.Success) {
        return Promise.reject(new Error(response.data.message))
      }

      return response.data

    } catch (error) {
      if (error instanceof Error) {
        console.error("Failed:", error.message);
        return Promise.reject(new Error("Failed: " + error.message));
      }
      return Promise.reject(new Error("An unknown error occurred during the request."));
    }
  }

  public async approveRechargeRequest(params: RechargeRequestApprovalParams): Promise<ApiResponse> {
    const response = await this.client.post<ApiResponse>(
      MAIN_API.TRANSACTION.APPROVE_RECHARGE_REQUEST,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async declineRechargeRequest(params: RechargeRequestApprovalParams): Promise<ApiResponse> {
    const response = await this.client.post<ApiResponse>(
      MAIN_API.TRANSACTION.DECLINE_RECHARGE_REQUEST,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async getRechargeRequest(): Promise<ApiResponse<RechargeRequests>> {
    const response = await this.client.post<ApiResponse<RechargeRequests>>(
      MAIN_API.TRANSACTION.GET_RECHARGE_REQUEST,
      {}
    );

    await handleErrorResponse(response);

    return response.data;
  }
}
