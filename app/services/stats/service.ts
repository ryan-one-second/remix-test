import type { AxiosInstance } from "axios";
import { MAIN_API } from "../api";
import type {
  StatAgentDayParams,
  StatAgentDay,
  TopStatParams,
  TopStat,
  DailyTopData,
  DailyTopDataParams,
  StatUserDayParams,
  StatUserDay,
  BetHistorySummaryParams,
  BetHistory,
  BetHistorySummaryData,
  BetHistoryParams,
  BetHistoryDetailParams,
  BetHistoryDetail,
} from "./types";
import type { ApiResponse } from "../types";
import { handleErrorResponse } from "@app/utils/response";
import { ApiStatusCode } from "@app/enums/status-code";
import { signOut } from "@app/utils/signOut";

export class StatsService {
  constructor(private client: AxiosInstance) { }

  public async getStatAgentDay(params: StatAgentDayParams): Promise<ApiResponse<StatAgentDay>> {
    try {
      const response = await this.client.post<ApiResponse<StatAgentDay>>(MAIN_API.STATS.GET_STAT_AGENT_DAY, params);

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

  public async getStatUserDay(
    params: StatUserDayParams
  ): Promise<ApiResponse<StatUserDay>> {
    const response = await this.client.post<ApiResponse<StatUserDay>>(
      MAIN_API.STATS.GET_STAT_USER_DAY,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async getTopStat(
    params: TopStatParams
  ): Promise<ApiResponse<TopStat>> {
    const response = await this.client.post<ApiResponse<TopStat>>(
      MAIN_API.STATS.GET_TOP_STAT,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async getDailyTopData(
    params: DailyTopDataParams
  ): Promise<ApiResponse<DailyTopData>> {
    const response = await this.client.post<ApiResponse<DailyTopData>>(
      MAIN_API.STATS.GET_DAILY_TOP_DATA,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async getBetHistorySummary(
    params: BetHistorySummaryParams
  ): Promise<ApiResponse<BetHistorySummaryData>> {
    const response = await this.client.post<ApiResponse<BetHistorySummaryData>>(
      MAIN_API.STATS.GET_BET_HISTORY_SUMMARY,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async getBetHistory(
    params: BetHistoryParams
  ): Promise<ApiResponse<BetHistory>> {
    const response = await this.client.post<ApiResponse<BetHistory>>(
      MAIN_API.STATS.GET_BET_HISTORY,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }

  public async getBetHistoryDetail(
    params: BetHistoryDetailParams
  ): Promise<ApiResponse<BetHistoryDetail>> {
    const response = await this.client.post<ApiResponse<BetHistoryDetail>>(
      MAIN_API.STATS.GET_BET_HISTORY_DETAIL,
      params
    );

    await handleErrorResponse(response);

    return response.data;
  }
}
