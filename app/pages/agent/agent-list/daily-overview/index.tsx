"use client";

import Button from "@app/components/button/button";
import DatePickerNumber from "@app/components/date-pickers/date-picker-number";
import Table from "@app/components/table";
import TablePagination from "@app/components/table/pagination";
import AgentChip from "@app/components/typography/agent-chip";
import { COLORS } from "@app/constants/colors";
import { INITIAL_ROW_COUNT } from "@app/constants/pagination";
import type { AgentBasicInfo } from "@app/services/agent/types";
import type { StatAgentDayParams } from "@app/services/stats/types";
import { useStatsStore } from "@app/stores/stats/store";
import { formatNumber } from "@app/utils/data";
import { formatDateNumber, getBeginEndDate } from "@app/utils/date";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";

interface Props {
  agent: AgentBasicInfo;
}

export default function DailyOverview(props: Props) {
  const {t} = useTranslation();

  const [agentDayStats, agentDayStatsLoading, getStatAgentDay] = useStatsStore(
    useShallow((state) => [
      state.agentDayStats,
      state.agentDayStatsLoading,
      state.getStatAgentDay,
    ])
  );

  const [filters, setFilters] = useState<StatAgentDayParams>({
    ...getBeginEndDate(),
    targetAgentId: props.agent.agentid,
    page: 0,
    pageSize: INITIAL_ROW_COUNT,
  });

  useEffect(() => {
    getStatAgentDay(filters);
  }, [filters.page, filters.pageSize]);

  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-4 mb-4">
        <DatePickerNumber
          label={t("begin_date")}
          timestamp={filters.begin}
          onAccept={(newDate) =>
            setFilters((prev) => ({ ...prev, begin: newDate }))
          }
        />

        <DatePickerNumber
          label={t("end_date")}
          timestamp={filters.end}
          onAccept={(newDate) =>
            setFilters((prev) => ({ ...prev, end: newDate }))
          }
        />

        <Button
          label={t("search")}
          onClick={() => {
            getStatAgentDay({ ...filters, page: 0 });
            setFilters((prev) => ({ ...prev, page: 0 }));
          }}
        />
      </div>

      <Table
        loading={agentDayStatsLoading}
        customHead={
          <>
            <tr>
              <th rowSpan={2}>{t("date")}</th>
              <th rowSpan={2}>{t("agent_id")}</th>
              <th rowSpan={2}>{t("currency")}</th>
              <th rowSpan={2}>{t("start_rmoney")}</th>
              <th rowSpan={2}>{t("end_rmoney")}</th>
              <th colSpan={5} style={{ textAlign: "center" }}>
                {t("rmoney_overview")}
              </th>
            </tr>
            <tr>
              <th>{t("participating_users")}</th>
              <th>{t("bet")}</th>
              <th>{t("bet_failure_refund")}</th>
              <th>{t("winning")}</th>
              <th>{t("profit")}</th>
            </tr>
          </>
        }
        data={agentDayStats?.operatorStat ?? []}
        renderRow={(row) => {
          const totalBetMoney = Number.isNaN(Number(row.totalBetMoney))
            ? 0
            : Number(row.totalBetMoney);
          const totalWinMoney = Number.isNaN(Number(row.totalWinMoney))
            ? 0
            : Number(row.totalWinMoney);
          const totalProfit = totalWinMoney - totalBetMoney;
          const totalBetUser = Number.isNaN(Number(row.totalBetUser))
            ? 0
            : Number(row.totalBetUser);
          const totalCancelMoney = Number.isNaN(Number(row.totalCancelMoney))
            ? 0
            : Number(row.totalCancelMoney);

          return (
            <>
              <td>{formatDateNumber(row.day)}</td>
              <td>
                <AgentChip agentid={row.agentid} />
              </td>
              <td>{row.currency}</td>
              <td>{formatNumber(row.maxStartR)}</td>
              <td>{formatNumber(row.maxEndR)}</td>
              <td>{formatNumber(totalBetUser)}</td>
              <td>{formatNumber(totalBetMoney)}</td>
              <td>{formatNumber(totalCancelMoney)}</td>
              <td>{formatNumber(totalWinMoney)}</td>
              <td
                style={{ color: totalProfit >= 0 ? COLORS.green : COLORS.red }}
              >
                {formatNumber(totalProfit)}
              </td>
            </>
          );
        }}
        footer={
          <TablePagination
            maxCount={agentDayStats?.maxCount ?? 0}
            page={filters.page ?? 0}
            onPageChange={(newPage) => {
              setFilters((prev) => ({ ...prev, page: newPage }));
            }}
            rowsPerPage={filters.pageSize ?? INITIAL_ROW_COUNT}
            onRowsPerPageChange={(newRowsPerPage) => {
              setFilters((prev) => ({
                ...prev,
                pageSize: newRowsPerPage,
                page: 0,
              }));
            }}
          />
        }
      />
    </div>
  );
}
