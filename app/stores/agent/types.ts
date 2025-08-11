import type { AgentInfo, AgentList, CreateAgentParams, RemoveAgentParams, UpdateInfoParams, UpdatePasswordParams, Users, UsersParams } from "@app/services/agent/types";
import type { ApiResponse } from "@app/services/types";

export type AgentStore = {
    info: AgentInfo | null
    infoLoading: boolean
    getInfo: () => Promise<void>
    updateInfo: (data: UpdateInfoParams) => Promise<void>
    updateCurrentBalance: (currency: string, delta: number) => void

    subordinateInfoMap: Record<string, AgentInfo | undefined>
    subordinateInfoLoading: boolean
    getSubordinateInfo: (targetAgentId: string) => Promise<void>
    updateSubordinateBalance: (agentId: string, currency: string, delta: number) => void
    removeSubordinate: (targetAgentId: string) => void

    agentList: AgentList | null
    agentListLoading: boolean
    getAgentList: () => Promise<void>

    users: Users | null
    usersLoading: boolean
    getUsers: (data: UsersParams) => Promise<void>

    updatePasswordLoading: boolean
    updatePassword: (data: UpdatePasswordParams) => Promise<boolean>

    createAgentLoading: boolean
    createAgent: (data: CreateAgentParams) => Promise<ApiResponse>

    removeAgentLoading: boolean
    removeAgent: (data: RemoveAgentParams) => Promise<void>

    resetAgentInfo: () => void
};