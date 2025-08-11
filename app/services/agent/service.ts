import type { AxiosInstance } from "axios";
import { MAIN_API } from "../api";
import type { ApiResponse } from "../types";
import { handleErrorResponse } from "@app/utils/response";
import type {
    AgentInfoParams,
    AgentInfo,
    AgentList,
    UsersParams,
    Users,
    UpdatePasswordParams,
    CreateAgentParams,
    RemoveAgentParams,
    UpdateInfoParams,
    UpdateInfoData
} from "./types";
import { ApiStatusCode } from "@app/enums/status-code";
import { signOut } from "@app/utils/signOut";

export class AgentService {
    constructor(private client: AxiosInstance) { }

    public async getInfo(params: AgentInfoParams): Promise<ApiResponse<AgentInfo>> {
        try {
            const response = await this.client.post<ApiResponse<AgentInfo>>(MAIN_API.AGENT.GET_INFO, params)
            console.log(response)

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

    public async getAgentList(): Promise<ApiResponse<AgentList>> {
        const response = await this.client.post<ApiResponse<AgentList>>(MAIN_API.AGENT.GET_AGENT_LIST, {})

        await handleErrorResponse(response)

        return response.data
    }

    public async getUsers(params: UsersParams): Promise<ApiResponse<Users>> {
        const response = await this.client.post<ApiResponse<Users>>(MAIN_API.AGENT.GET_USERS, params)

        await handleErrorResponse(response)

        return response.data
    }

    public async updatePassword(params: UpdatePasswordParams): Promise<ApiResponse> {
        const response = await this.client.post<ApiResponse>(MAIN_API.AGENT.UPDATE_PASSWORD, params)

        await handleErrorResponse(response)

        return response.data
    }

    // Special implementation based on backend
    // [Frontend] lib/pages/agent/agent-list/create-agent-form.tsx
    // [Backend] src/backoffice/module/services/agent/services/create-agent.ts
    public async createAgent(params: CreateAgentParams): Promise<ApiResponse> {
        const response = await this.client.post<ApiResponse>(MAIN_API.AGENT.CREATE_AGENT, params)

        return response.data
    }

    public async removeAgent(params: RemoveAgentParams): Promise<ApiResponse> {
        const response = await this.client.post<ApiResponse>(MAIN_API.AGENT.REMOVE_AGENT, params)

        await handleErrorResponse(response)

        return response.data
    }

    public async updateInfo(params: UpdateInfoParams): Promise<ApiResponse<UpdateInfoData>> {
        const response = await this.client.post<ApiResponse<UpdateInfoData>>(MAIN_API.AGENT.UPDATE_INFO, params)

        await handleErrorResponse(response)

        return response.data
    }
}