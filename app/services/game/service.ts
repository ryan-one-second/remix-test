import type { AxiosInstance } from "axios";
import { MAIN_API } from "../api";
import type { ApiResponse } from "../types";
import { handleErrorResponse } from "@app/utils/response";
import type {
    GameFilterOptions,
    GameLimits,
    GameList,
    GetGameLimitsParams,
    GetGameListParams,
    UpdateGameLimitParams
} from "./types";
import { ApiStatusCode } from "@app/enums/status-code";
import { signOut } from "@app/utils/signOut";

export class GameService {
    constructor(private client: AxiosInstance) { }

    public async getGameFilterOptions(): Promise<ApiResponse<GameFilterOptions>> {
        try {
            const response = await this.client.post<ApiResponse<GameFilterOptions>>(MAIN_API.GAME.GET_GAME_FILTER_OPTIONS, {})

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

    public async getGameList(params: GetGameListParams): Promise<ApiResponse<GameList>> {
        const response = await this.client.post<ApiResponse<GameList>>(MAIN_API.GAME.GET_GAME_LIST, params)

        await handleErrorResponse(response)

        return response.data
    }

    public async getGameTypeSpecificSettings(): Promise<ApiResponse<GameLimits>> {
        const response = await this.client.post<ApiResponse<GameLimits>>(MAIN_API.GAME.GET_GAME_TYPE_SPECIFIC_SETTINGS, {})

        await handleErrorResponse(response)

        return response.data
    }

    public async getSubTypeSpecificSettings(): Promise<ApiResponse<GameLimits>> {
        const response = await this.client.post<ApiResponse<GameLimits>>(MAIN_API.GAME.GET_SUB_TYPE_SPECIFIC_SETTINGS, {})

        await handleErrorResponse(response)

        return response.data
    }

    public async getBrandSpecificSettings(params: GetGameLimitsParams): Promise<ApiResponse<GameLimits>> {
        const response = await this.client.post<ApiResponse<GameLimits>>(MAIN_API.GAME.GET_BRAND_SPECIFIC_SETTINGS, params)

        await handleErrorResponse(response)

        return response.data
    }

    public async getGameSpecificSettings(params: GetGameLimitsParams): Promise<ApiResponse<GameLimits>> {
        const response = await this.client.post<ApiResponse<GameLimits>>(MAIN_API.GAME.GET_GAME_SPECIFIC_SETTINGS, params)

        await handleErrorResponse(response)

        return response.data
    }

    public async updateGameTypeSpecificSettings(params: UpdateGameLimitParams): Promise<ApiResponse> {
        const response = await this.client.post<ApiResponse>(MAIN_API.GAME.UPDATE_GAME_TYPE_SPECIFIC_SETTINGS, params)

        await handleErrorResponse(response)

        return response.data
    }

    public async updateSubTypeSpecificSettings(params: UpdateGameLimitParams): Promise<ApiResponse> {
        const response = await this.client.post<ApiResponse>(MAIN_API.GAME.UPDATE_SUB_TYPE_SPECIFIC_SETTINGS, params)

        await handleErrorResponse(response)

        return response.data
    }

    public async updateBrandSpecificSettings(params: UpdateGameLimitParams): Promise<ApiResponse> {
        const response = await this.client.post<ApiResponse>(MAIN_API.GAME.UPDATE_BRAND_SPECIFIC_SETTINGS, params)

        await handleErrorResponse(response)

        return response.data
    }

    public async updateGameSpecificSettings(params: UpdateGameLimitParams): Promise<ApiResponse> {
        const response = await this.client.post<ApiResponse>(MAIN_API.GAME.UPDATE_GAME_SPECIFIC_SETTINGS, params)

        await handleErrorResponse(response)

        return response.data
    }
}