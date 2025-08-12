"use client";

import Table from "@app/components/table";
import TablePagination from "@app/components/table/pagination";
import AgentChip from "@app/components/typography/agent-chip";
import { INITIAL_ROW_COUNT } from "@app/constants/pagination";
import type { AgentBasicInfo } from "@app/services/agent/types";
import type { TransactionsParams } from "@app/services/transaction/types";
import { useTransactionStore } from "@app/stores/transaction/store";
import { formatNumber } from "@app/utils/data";
import { displayDate } from "@app/utils/date";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useShallow } from "zustand/react/shallow";

interface Props {
  agent: AgentBasicInfo;
}

export default function SubOffer(props: Props) {
  const {t} = useTranslation();

  const [transactions, transactionsLoading, getTransactions] =
    useTransactionStore(
      useShallow((state) => [
        state.transactions,
        state.transactionsLoading,
        state.getTransactions,
      ])
    );

  const [filters, setFilters] = useState<TransactionsParams>({
    agentid: props.agent.agentid,
    page: 0,
    pageSize: INITIAL_ROW_COUNT,
  });

  useEffect(() => {
    getTransactions(filters);
  }, [filters.page, filters.pageSize]);

  return (
    <div>
      <Table
        loading={transactionsLoading}
        data={transactions?.transactions ?? []}
        head={[
          t("registration_date"),
          t("agent_id"),
          t("log_type"),
          t("currency"),
          t("amount"),
          t("after_balance"),
        ]}
        renderRow={(row) => {
          return (
            <>
              <td>{displayDate(row.date)}</td>
              <td>
                <AgentChip agentid={row.agentid} />
              </td>
              <td>{row.log_type}</td>
              <td>{row.currency}</td>
              <td>{formatNumber(row.amount)}</td>
              <td>{formatNumber(row.after_balance)}</td>
            </>
          );
        }}
        footer={
          <TablePagination
            maxCount={transactions?.maxCount ?? 0}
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
