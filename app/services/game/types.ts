export interface GameFilterOptions {
    brands: { brandcode: string, name_en: string, name_ko: string }[]
    gametypes: string[]
    subtypes: string[]
}

export interface Game {
    id: number
    brandcode: string
    gamecode: string
    launchcode: string | null
    vendor_company: string
    gametype: string
    subtype: string | null
    play_url: string
    org_name: Record<string, string>
    i18n_name: Record<string, string>
    icon_img: Record<string, string>
    used: boolean
    order: number
    created_at: string
    support_currency: string
}

export interface GameList {
    games: Game[]
    maxCount: number
}

export interface GetGameListParams {
    brandcode: string
    gametype: string
    gameName: string
    page?: number
    pageSize?: number
}

export interface SpecificSettings {
    id: number
    agentid: string
    brandcode: string
    brand_name_en: string | null
    brand_name_ko: string | null
    gamecode: string
    gametype: string
    subtype: string
    i18n_name: Record<string, string> | null
    used: boolean
    min: number | null
    max: number | null
    win: number | null
}

export interface GameLimits {
    limits: SpecificSettings[]
    maxCount: number
}

export interface GetGameLimitsParams {
    brandcode?: string
    gameName?: string
    page?: number
    pageSize?: number
}

export interface UpdateGameLimitParams {
    brandcode?: string
    brandName?: string
    gamecode?: string
    subtype?: string
    gameType?: string
    gameName?: string
    min: number | null
    max: number | null
    win: number | null
    used: boolean
}