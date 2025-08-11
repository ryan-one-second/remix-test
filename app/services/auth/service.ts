import type { AxiosInstance } from "axios";
import { handleErrorResponse } from "@app/utils/response";
import type {
    LoginData,
    LoginHistory,
    LoginHistoryParams,
    LoginParams
} from "./types";
import type { ApiResponse } from "@app/services/types";
import { MAIN_API } from "@app/services/api";
import { ApiStatusCode } from "@app/enums/status-code";

export class AuthService {
    constructor(private client: AxiosInstance) { }

    public async login(data: LoginParams): Promise<ApiResponse<LoginData>> {
        try {
            const response = await this.client.post<ApiResponse<LoginData>>(MAIN_API.AUTH.LOGIN, data)

            if (response.data.status !== ApiStatusCode.Success) {
                return Promise.reject(new Error(response.data.message))
            }

            return response.data

        } catch (error) {
            if (error instanceof Error) {
                console.error("Login failed:", error.message);
                return Promise.reject(new Error("Login failed: " + error.message));
            }
            return Promise.reject(new Error("An unknown error occurred during login."));
        }
    }

    public async getLoginHistory(params: LoginHistoryParams): Promise<ApiResponse<LoginHistory>> {
        const response = await this.client.post<ApiResponse<LoginHistory>>(MAIN_API.AUTH.GET_LOGIN_HISTORY, params)

        await handleErrorResponse(response)

        return response.data
    }

}