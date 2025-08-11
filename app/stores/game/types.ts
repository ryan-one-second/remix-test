import type { GameFilterOptions, GameLimits, GameList, GetGameLimitsParams, GetGameListParams, UpdateGameLimitParams } from "@app/services/game/types";

export type GameStore = {
    brands: GameFilterOptions['brands'] | null
    gametypes: GameFilterOptions['gametypes'] | null
    subtypes: GameFilterOptions['subtypes'] | null
    getGameFilterOptions: () => Promise<void>

    gameList: GameList | null
    gameListLoading: boolean
    getGameList: (data: GetGameListParams) => Promise<void>

    gameTypeSpecificSettings: GameLimits | null
    gameTypeSpecificSettingsLoading: boolean
    getGameTypeSpecificSettings: () => Promise<void>
    updateGameTypeSpecificSettings: (data: UpdateGameLimitParams) => Promise<boolean>

    subTypeSpecificSettings: GameLimits | null
    subTypeSpecificSettingsLoading: boolean
    getSubTypeSpecificSettings: () => Promise<void>
    updateSubTypeSpecificSettings: (data: UpdateGameLimitParams) => Promise<boolean>

    brandSpecificSettings: GameLimits | null
    brandSpecificSettingsLoading: boolean
    getBrandSpecificSettings: (data: GetGameLimitsParams) => Promise<void>
    updateBrandSpecificSettings: (data: UpdateGameLimitParams) => Promise<boolean>

    gameSpecificSettings: GameLimits | null
    gameSpecificSettingsLoading: boolean
    getGameSpecificSettings: (data: GetGameLimitsParams) => Promise<void>
    updateGameSpecificSettings: (data: UpdateGameLimitParams) => Promise<boolean>
};