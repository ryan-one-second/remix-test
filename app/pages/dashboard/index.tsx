import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Table from '@app/components/table'
import { useAgentStore } from '@app/stores/agent/store';
import { useTranslation } from 'react-i18next';
import { useStatsStore } from '@app/stores/stats/store';
import Select from '@app/components/data-inputs/select';
import TablePagination from '@app/components/table/pagination';
import { INITIAL_ROW_COUNT } from '@app/constants/pagination';
import { formatDateNumber, getBeginEndDate } from '@app/utils/date';
import type { StatAgentDayParams } from '@app/services/stats/types';
import DatePickerNumber from '@app/components/date-pickers/date-picker-number';
import Button from '@app/components/button/button';
import { useShallow } from 'zustand/react/shallow'
import AgentChip from '@app/components/typography/agent-chip';
import { formatNumber } from '@app/utils/data';
import { Chart2, Grid7 } from 'iconsax-reactjs';
import { COLORS } from '@app/constants/colors';
import Rankings from './components/rankings';
import PageTitle from '@app/components/typography/page-title';
import useStateWithUrlParams from '@app/hooks/use-state-with-url-params';

const AgentStatChart = lazy(() => import("./components/agent-stat-chart"));

export default function DashboardPage() {
    const { t } = useTranslation()
    const [isChartActive, setIsChartActive] = useState<boolean>(false)
    const [selectedCurrency, setSelectedCurrency] = useState<string>('')
    const refHook = useRef<boolean>(false)

    const [info, agentList] = useAgentStore(useShallow((state) => [
        state.info,
        state.agentList,
    ]))
    const [agentDayStats, agentDayStatsAll, agentDayStatsLoading, getStatAgentDay, getStatAgentDayAll] = useStatsStore(useShallow((state) => [
        state.agentDayStats,
        state.agentDayStatsAll,
        state.agentDayStatsLoading,
        state.getStatAgentDay,
        state.getStatAgentDayAll,
    ]))

    const [filters, setFilters, updateUrl] = useStateWithUrlParams<StatAgentDayParams>({
        ...getBeginEndDate(),
        targetAgentId: 'all',
        page: 0,
        pageSize: INITIAL_ROW_COUNT,
    })

    useEffect(() => {
        getStatAgentDay(filters)
        updateUrl()
    }, [filters.page, filters.pageSize])

    useEffect(() => {
        getStatAgentDayAll({
            targetAgentId: 'all',
            begin: filters.begin,
            end: filters.end,
        })
        updateUrl()
    }, [refHook.current])

    return (
        <main className='p-8'>
            <PageTitle title={t('agent_overview_summary')} />

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-end mb-4">
                <div className='flex flex-wrap items-baseline gap-4'>
                    <Select
                        label={t('agent_id')}
                        options={agentList?.operators.map(data => data.agentid)}
                        value={filters.targetAgentId}
                        onChange={value => setFilters(prev => ({ ...prev, targetAgentId: value }))}
                        includeAll
                    />

                    <DatePickerNumber
                        label={t('begin_date')}
                        timestamp={filters.begin}
                        onAccept={newDate => setFilters(prev => ({ ...prev, begin: newDate }))}
                    />

                    <DatePickerNumber
                        label={t('end_date')}
                        timestamp={filters.end}
                        onAccept={newDate => setFilters(prev => ({ ...prev, end: newDate }))}
                    />

                    <Button
                        label={t('search')}
                        onClick={() => {
                            getStatAgentDay({ ...filters, page: 0 })
                            setFilters(prev => ({ ...prev, page: 0 }))
                            refHook.current = !refHook.current
                        }}
                    />
                </div>

                <div className="tooltip" data-tip={t('change_layout')}>
                    <button className='btn btn-primary' onClick={() => setIsChartActive(prev => !prev)} aria-label={t('change_layout')}>
                        {isChartActive ? <Grid7 /> : <Chart2 />}
                    </button>
                </div>
            </div>

            {
                isChartActive
                    ? <div className="overflow-x-auto rounded-box border border-base-content/10 bg-base-100">
                        <Suspense
                            fallback={
                                <div className="flex justify-center bg-base-200 h-[400px] w-full">
                                    <span className="loading loading-bars loading-xl"></span>
                                </div>
                            }
                        >
                            <AgentStatChart
                                agentDayStats={agentDayStatsAll?.operatorStat ?? []}
                                currencyList={info?.agentCurrency.map(e => e.currency) ?? []}
                                selectedOperator={filters.targetAgentId}
                                selectedCurrency={selectedCurrency}
                                setSelectedCurrency={setSelectedCurrency}
                            />
                        </Suspense>
                    </div>
                    : <Table
                        loading={agentDayStatsLoading}
                        fixedRowCount={filters.pageSize}
                        columnCount={10}
                        customHead={
                            <>
                                <tr>
                                    <th rowSpan={2}>{t('date')}</th>
                                    <th rowSpan={2}>{t('agent_id')}</th>
                                    <th rowSpan={2}>{t('currency')}</th>
                                    <th rowSpan={2}>{t('start_rmoney')}</th>
                                    <th rowSpan={2}>{t('end_rmoney')}</th>
                                    <th colSpan={5} style={{ textAlign: 'center' }}>{t('rmoney_overview')}</th>
                                </tr>
                                <tr>
                                    <th>{t('participating_users')}</th>
                                    <th>{t('bet')}</th>
                                    <th>{t('bet_failure_refund')}</th>
                                    <th>{t('winning')}</th>
                                    <th>{t('profit')}</th>
                                </tr>
                            </>
                        }
                        data={agentDayStats?.operatorStat ?? []}
                        renderRow={(row) => {
                            const totalBetMoney = Number.isNaN(Number(row.totalBetMoney)) ? 0 : Number(row.totalBetMoney)
                            const totalWinMoney = Number.isNaN(Number(row.totalWinMoney)) ? 0 : Number(row.totalWinMoney)
                            const totalProfit = totalWinMoney - totalBetMoney
                            const totalBetUser = Number.isNaN(Number(row.totalBetUser)) ? 0 : Number(row.totalBetUser)
                            const totalCancelMoney = Number.isNaN(Number(row.totalCancelMoney)) ? 0 : Number(row.totalCancelMoney)

                            return (
                                <>
                                    <td>{formatDateNumber(row.day)}</td>
                                    <td><AgentChip agentid={row.agentid} /></td>
                                    <td>{row.currency}</td>
                                    <td>{formatNumber(row.maxStartR)}</td>
                                    <td>{formatNumber(row.maxEndR)}</td>
                                    <td>{formatNumber(totalBetUser)}</td>
                                    <td>{formatNumber(totalBetMoney)}</td>
                                    <td>{formatNumber(totalCancelMoney)}</td>
                                    <td>{formatNumber(totalWinMoney)}</td>
                                    <td style={{ color: totalProfit >= 0 ? COLORS.green : COLORS.red }}>
                                        {formatNumber(totalProfit)}
                                    </td>
                                </>
                            );
                        }}

                        footer={
                            <TablePagination
                                maxCount={agentDayStats?.maxCount ?? 0}
                                page={filters.page ?? 0}
                                onPageChange={(newPage) => { setFilters(prev => ({ ...prev, page: newPage })) }}
                                rowsPerPage={filters.pageSize ?? INITIAL_ROW_COUNT}
                                onRowsPerPageChange={(newRowsPerPage) => {
                                    setFilters(prev => ({ ...prev, pageSize: newRowsPerPage, page: 0 }))
                                }}
                            />
                        }
                    />
            }

            <Rankings begin={filters.begin} end={filters.end} refHook={refHook.current} />

        </main>
    );
}