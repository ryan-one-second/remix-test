'use client'

import { ResponsiveContainer, Bar, BarChart, Legend, Tooltip, XAxis, YAxis } from 'recharts';
import { useEffect } from "react";
import { useTranslation } from 'react-i18next';
import type { AgentStat } from "@app/services/stats/types";
import { formatDateNumber } from "@app/utils/date";
import Select from '@app/components/data-inputs/select';
import { formatNumber } from '@app/utils/data';
import { CloseCircle } from 'iconsax-reactjs';
import { COLORS } from '@app/constants/colors';

interface Props {
    agentDayStats: AgentStat[]
    selectedOperator: string
    currencyList: string[]
    selectedCurrency: string
    setSelectedCurrency: (currency: string) => void
}

export default function AgentStatChart({ agentDayStats, selectedOperator, currencyList, selectedCurrency, setSelectedCurrency }: Props) {
    const { t } = useTranslation()

    useEffect(() => {
        if (currencyList.length > 0 && !selectedCurrency) {
            setSelectedCurrency(currencyList[0]);
        }
    }, [currencyList, selectedCurrency]);

    let filteredStats: AgentStat[];
    let dataset: {
        day: number;
        totalBetMoney: number;
        totalWinMoney: number;
    }[];

    if (selectedOperator === 'all') {
        filteredStats = agentDayStats.filter(stat => stat.currency === selectedCurrency);

        const groupedDataset = filteredStats.reduce((acc, stat) => {
            const day = stat.day;
            const totalBetMoney = Number(stat.totalBetMoney) || 0;
            const totalWinMoney = Number(stat.totalWinMoney) || 0;

            if (!acc[day]) {
                acc[day] = { day, totalBetMoney: 0, totalWinMoney: 0 };
            }

            acc[day].totalBetMoney += totalBetMoney;
            acc[day].totalWinMoney += totalWinMoney;

            return acc;
        }, {} as Record<number, { day: number; totalBetMoney: number; totalWinMoney: number }>);

        dataset = Object.values(groupedDataset);
    } else {
        filteredStats = agentDayStats
            .filter(stat => stat.agentid === selectedOperator && stat.currency === selectedCurrency)
            .sort((a, b) => a.day - b.day);

        dataset = filteredStats.map(stat => ({
            day: stat.day,
            totalBetMoney: Number(stat.totalBetMoney) || 0,
            totalWinMoney: Number(stat.totalWinMoney) || 0,
        }));
    }

    const activeUsers = filteredStats.reduce((sum, e) => {
        const totalBetUser = Number.isNaN(Number(e.totalBetUser)) ? 0 : Number(e.totalBetUser)
        return sum + totalBetUser
    }, 0)

    const totalBets = filteredStats.reduce((sum, e) => {
        const totalBetMoney = Number.isNaN(Number(e.totalBetMoney)) ? 0 : Number(e.totalBetMoney)
        return sum + totalBetMoney
    }, 0)

    const totalWin = filteredStats.reduce((sum, e) => {
        const totalWinMoney = Number.isNaN(Number(e.totalWinMoney)) ? 0 : Number(e.totalWinMoney)
        return sum + totalWinMoney
    }, 0)

    return (
        <div className='m-4'>
            <div className='flex flex-col sm:flex-row pt-3 pl-6'>
                <Select
                    label={t('currency')}
                    options={currencyList}
                    value={selectedCurrency}
                    onChange={value => setSelectedCurrency(value)}
                />

                <div className="w-full mx-auto overflow-x-hidden">
                    <div className="stats stats-vertical lg:stats-horizontal bg-base-100 w-full">
                        <div className="stat text-center items-center">
                            <div className="stat-title">{t('active_users')}</div>
                            <div className="stat-value">
                                {activeUsers?.toLocaleString(undefined, {
                                    maximumFractionDigits: 0,
                                    minimumFractionDigits: 0,
                                })}
                            </div>
                        </div>

                        <div className="stat text-center items-center">
                            <div className="stat-title">{t('total_bet_money')}</div>
                            <div className="stat-value">
                                {totalBets?.toLocaleString(undefined, {
                                    maximumFractionDigits: 0,
                                    minimumFractionDigits: 0,
                                })}
                            </div>
                        </div>

                        <div className="stat text-center items-center">
                            <div className="stat-title">{t('total_win_money')}</div>
                            <div className="stat-value">
                                {totalWin?.toLocaleString(undefined, {
                                    maximumFractionDigits: 0,
                                    minimumFractionDigits: 0,
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {
                dataset.length !== 0
                    ? <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={dataset}>
                            <Legend
                                verticalAlign="top"
                                layout="horizontal"
                                align="center"
                                wrapperStyle={{
                                    paddingTop: 20,
                                    paddingBottom: 20,
                                }}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'var(--color-base-300)',
                                    borderColor: 'var(--color-base-300)'
                                }}
                                cursor={{ fill: 'color-mix(in oklab, var(--color-base-content) 10%, transparent)' }}
                                labelFormatter={(label: number) => formatDateNumber(label)}
                                formatter={(value: number, name: string) => [formatNumber(value), name]}
                            />
                            <XAxis dataKey="day" tickFormatter={(value: number) => formatDateNumber(value)} fontSize={14} />
                            <YAxis tickFormatter={(value: number) => formatNumber(value)} fontSize={14} />

                            <Bar dataKey="totalBetMoney" name={t('bet_money')} fill={COLORS.blue} />
                            <Bar dataKey="totalWinMoney" name={t('win_money')} fill={COLORS.green} />
                        </BarChart>
                    </ResponsiveContainer>
                    :
                    (
                        <div className="w-full h-[400px] flex items-center justify-center text-base-content bg-base-200 rounded-lg">
                            <div className="text-center space-y-2">
                                <div className="flex justify-center">
                                    <CloseCircle className="w-10 h-10 text-base-content/60" />
                                </div>
                                <p className="text-lg font-medium">{t('no_data_available')}</p>
                                <p className="text-sm text-base-content/60">{t('try_to_adjust_filters')}</p>
                            </div>
                        </div>
                    )
            }
        </div>

    );
};
