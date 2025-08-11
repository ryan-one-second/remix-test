import Table from "@app/components/table";
import { useGameStore } from "@app/stores/game/store";
import { useStatsStore } from "@app/stores/stats/store";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";

interface RankingsProp {
    begin: number
    end: number
    refHook: boolean
}

export default function Rankings(props: RankingsProp) {
    const { t, i18n } = useTranslation()
    const locale = i18n.language

    const [topStats, topStatLoading, getTopStat, dailyTopData, dailyTopDataLoading, getDailyTopData] = useStatsStore(useShallow((state) => [
        state.topStats,
        state.topStatLoading,
        state.getTopStat,

        state.dailyTopData,
        state.dailyTopDataLoading,
        state.getDailyTopData
    ]))

    const brands = useGameStore((state) => state.brands)

    useEffect(() => {
        getTopStat({ begin: props.begin, end: props.end })
        getDailyTopData({ begin: props.begin, end: props.end })
    }, [props.refHook]);

    return (
        <div className="space-y-8 py-8">
            <div className="flex row gap-4">
                {/* Top Daily Bets */}
                <div className="flex-1 overflow-auto">
                    <h2 className="mb-4 text-sm md:text-base font-semibold">{t('top_daily_bets')}</h2>
                    <Table
                        centerItems
                        fixedRowCount={10}
                        head={[t('total_bet'), t('total_bet_count'), t('user'), t('agent')]}
                        loading={topStatLoading}
                        data={
                            (topStats?.betStat ?? []).sort((a, b) => {
                                const aTotal = Number(a.totalBet) || 0;
                                const bTotal = Number(b.totalBet) || 0;
                                return bTotal - aTotal;
                            })
                        }
                        renderRow={(row) => {
                            const totalBet = Number.isNaN(Number(row.totalBet)) ? 0 : Number(row.totalBet)
                            const totalBetCount = Number.isNaN(Number(row.totalBetCount)) ? 0 : Number(row.totalBetCount)

                            return (
                                <>
                                    <td>
                                        {totalBet.toLocaleString(undefined, {
                                            maximumFractionDigits: 0,
                                            minimumFractionDigits: 0,
                                        })}
                                    </td>
                                    <td>
                                        {totalBetCount.toLocaleString(undefined, {
                                            maximumFractionDigits: 0,
                                            minimumFractionDigits: 0,
                                        })}
                                    </td>
                                    <td>{row.userid}</td>
                                    <td>{row.agentid}</td>
                                </>
                            );
                        }}
                    />
                </div>

                {/* Top Daily Rewards */}
                <div className="flex-1 overflow-auto">
                    <h2 className="mb-4 text-sm md:text-base font-semibold">{t('top_daily_rewards')}</h2>
                    <Table
                        centerItems
                        fixedRowCount={10}
                        head={[t('total_win'), t('win_count'), t('user'), t('agent')]}
                        loading={topStatLoading}
                        data={
                            (topStats?.betwinStat ?? []).sort((a, b) => {
                                const aTotal = Number(a.totalWin) || 0;
                                const bTotal = Number(b.totalWin) || 0;
                                return bTotal - aTotal;
                            })
                        }
                        renderRow={(row) => {
                            const totalWin = Number.isNaN(Number(row.totalWin)) ? 0 : Number(row.totalWin)
                            const totalWinCount = Number.isNaN(Number(row.totalWinCount)) ? 0 : Number(row.totalWinCount)

                            return (
                                <>
                                    <td>
                                        {totalWin.toLocaleString(undefined, {
                                            maximumFractionDigits: 0,
                                            minimumFractionDigits: 0,
                                        })}
                                    </td>
                                    <td>
                                        {totalWinCount.toLocaleString(undefined, {
                                            maximumFractionDigits: 0,
                                            minimumFractionDigits: 0,
                                        })}
                                    </td>
                                    <td>{row.userid}</td>
                                    <td>{row.agentid}</td>
                                </>
                            );
                        }}
                    />
                </div>

                {/* Highest win amount per session */}
                <div className="flex-1 overflow-auto">
                    <h2 className="mb-4 text-sm md:text-base font-semibold">{t('highest_win_amount_per_session')}</h2>
                    <Table
                        centerItems
                        fixedRowCount={10}
                        head={[t('amount'), t('user'), t('agent')]}
                        loading={topStatLoading}
                        data={
                            (topStats?.winStat ?? []).sort((a, b) => {
                                const aTotal = Number(a.totalWin) || 0;
                                const bTotal = Number(b.totalWin) || 0;
                                return bTotal - aTotal;
                            })
                        }
                        renderRow={(row) => {
                            const totalWin = Number.isNaN(Number(row.totalWin)) ? 0 : Number(row.totalWin)

                            return (
                                <>
                                    <td>
                                        {totalWin.toLocaleString(undefined, {
                                            maximumFractionDigits: 0,
                                            minimumFractionDigits: 0,
                                        })}
                                    </td>
                                    <td>{row.userid}</td>
                                    <td>{row.agentid}</td>
                                </>
                            );
                        }}
                    />
                </div>
            </div>

            <div className='flex flex-row gap-4'>
                {/* [SLOT] Daily Top 10 Game Companies */}
                <div className="flex-1 overflow-auto">
                    <h2 className="mb-4 text-sm md:text-base font-semibold">{t('slot_daily_top_10_game_companies')}</h2>
                    <Table
                        centerItems
                        fixedRowCount={10}
                        rowCountHeader={t('ranking')}
                        head={[t('game_company'), t('bet_count')]}
                        loading={dailyTopDataLoading}
                        data={dailyTopData?.slotBrand ?? []}
                        renderRow={(row) => {
                            const brand = brands?.find((data) => data.brandcode === row.brandcode)
                            let brandName = brand?.name_en
                            if (locale == 'ko') {
                                brandName = brand?.name_ko
                            }
                            return (
                                <>
                                    <td>{brandName}</td>
                                    <td>{row.bet_count.toLocaleString()}</td>
                                </>
                            );
                        }}
                    />
                </div>

                {/* [SLOT] Daily Top 10 Games */}
                <div className="flex-1 overflow-auto">
                    <h2 className="mb-4 text-sm md:text-base font-semibold">{t('slot_daily_top_10_games')}</h2>
                    <Table
                        centerItems
                        fixedRowCount={10}
                        rowCountHeader={t('ranking')}
                        head={[t('game_code'), t('game_company'), t('bet_count')]}
                        loading={dailyTopDataLoading}
                        data={dailyTopData?.slotBest ?? []}
                        renderRow={(row) => {
                            const brand = brands?.find((data) => data.brandcode === row.brandcode)
                            let brandName = brand?.name_en
                            if (locale == 'ko') {
                                brandName = brand?.name_ko
                            }
                            return (
                                <>
                                    <td>{row.gamecode}</td>
                                    <td>{brandName}</td>
                                    <td>{row.bet_count.toLocaleString()}</td>
                                </>
                            );
                        }}
                    />
                </div>
            </div>

            <div className='flex flex-row gap-4'>

                {/* [CASINO] Daily Top 10 Game Companies */}
                <div className="flex-1 overflow-auto">
                    <h2 className="mb-4 text-sm md:text-base font-semibold">{t('casino_daily_top_10_game_companies')}</h2>
                    <Table
                        centerItems
                        fixedRowCount={10}
                        rowCountHeader={t('ranking')}
                        head={[t('game_company'), t('bet_count')]}
                        loading={dailyTopDataLoading}
                        data={dailyTopData?.liveBrand ?? []}
                        renderRow={(row) => {
                            const brand = brands?.find((data) => data.brandcode === row.brandcode)
                            let brandName = brand?.name_en
                            if (locale == 'ko') {
                                brandName = brand?.name_ko
                            }
                            return (
                                <>
                                    <td>{brandName}</td>
                                    <td>{row.bet_count.toLocaleString()}</td>
                                </>
                            );
                        }}
                    />
                </div>

                {/* [CASINO] Daily Top 10 Games */}
                <div className="flex-1 overflow-auto">
                    <h2 className="mb-4 text-sm md:text-base font-semibold">{t('casino_daily_top_10_games')}</h2>
                    <Table
                        centerItems
                        fixedRowCount={10}
                        rowCountHeader={t('ranking')}
                        head={[t('game_code'), t('game_company'), t('bet_count')]}
                        loading={dailyTopDataLoading}
                        data={dailyTopData?.liveBest ?? []}
                        renderRow={(row) => {
                            const brand = brands?.find((data) => data.brandcode === row.brandcode)
                            let brandName = brand?.name_en
                            if (locale == 'ko') {
                                brandName = brand?.name_ko
                            }
                            return (
                                <>
                                    <td>{row.gamecode}</td>
                                    <td>{brandName}</td>
                                    <td>{row.bet_count.toLocaleString()}</td>
                                </>
                            );
                        }}
                    />
                </div>
            </div>
        </div>
    )
}