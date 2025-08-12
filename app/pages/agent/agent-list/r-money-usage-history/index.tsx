
import Button from "@app/components/button/button"
import TextInput from "@app/components/data-inputs/text-input"
import DatePickerString from "@app/components/date-pickers/date-picker-string"
import Table from "@app/components/table"
import TablePagination from "@app/components/table/pagination"
import AgentChip from "@app/components/typography/agent-chip"
import { COLORS } from "@app/constants/colors"
import { INITIAL_ROW_COUNT } from "@app/constants/pagination"
import type { AgentBasicInfo } from "@app/services/agent/types"
import type { BalanceGiveLogParams } from "@app/services/transaction/types"
import { useTransactionStore } from "@app/stores/transaction/store"
import { formatNumber } from "@app/utils/data"
import { displayDate, formatDateNumber, getBeginEndDate } from "@app/utils/date"
import { balanceLogMessage } from "@app/utils/str"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { useShallow } from "zustand/react/shallow"

interface Props {
   agent: AgentBasicInfo
}

export function RMoneyUsageHistory(props: Props) {
   const {t} = useTranslation()

   const [balanceGiveLog, balanceGiveLogLoading, getBalanceGiveLog] = useTransactionStore(useShallow((state) => [
      state.balanceGiveLog,
      state.balanceGiveLogLoading,
      state.getBalanceGiveLog,
   ]))

   const { begin, end } = getBeginEndDate()

   const [filters, setFilters] = useState<BalanceGiveLogParams>({
      agentid: props.agent.agentid,
      targetAgentId: '',
      begin: formatDateNumber(begin) + 'T00:00:00.000Z',
      end: formatDateNumber(end) + 'T23:59:59.999Z',
      page: 0,
      pageSize: INITIAL_ROW_COUNT,
   })

   useEffect(() => {
      getBalanceGiveLog(filters)
   }, [filters.page, filters.pageSize])

   return (
      <div>
         <div className='flex flex-wrap items-baseline gap-4 mb-4'>
            <TextInput
               label={t('target_agent_id')}
               placeholder={t('enter_agent_id')}
               value={filters.targetAgentId}
               onChange={value => setFilters(prev => ({ ...prev, targetAgentId: value }))}
            />

            <DatePickerString
               start
               label={t('begin_date')}
               timestamp={filters.begin}
               onAccept={newDate => setFilters(prev => ({ ...prev, begin: newDate }))}
            />

            <DatePickerString
               label={t('end_date')}
               timestamp={filters.end}
               onAccept={newDate => setFilters(prev => ({ ...prev, end: newDate }))}
            />

            <Button
               label={t('search')}
               onClick={() => {
                  getBalanceGiveLog({ ...filters, page: 0 })
                  setFilters(prev => ({ ...prev, page: 0 }))
               }}
            />
         </div>

         <Table
            loading={balanceGiveLogLoading}
            data={balanceGiveLog?.log ?? []}
            head={[t('currency'), t('target_agent_id'), t('log_type'), t('before_money'), t('transaction_money'), t('after_money'), t('date_of_transaction')]}
            renderRow={(row) => {
               const log_type = balanceLogMessage(row.log_type.trim())
               return (
                  <>
                     <td>{row.currency}</td>
                     <td><AgentChip agentid={row.target_id} /></td>
                     <td>{log_type ? t(log_type) : log_type}</td>
                     <td>{formatNumber(row.after_balance - row.amount)}</td>
                     <td style={{ color: row.amount >= 0 ? COLORS.green : COLORS.red }}>
                        {formatNumber(row.amount)}
                     </td>
                     <td>{formatNumber(row.after_balance)}</td>
                     <td>{displayDate(row.timestamp)}</td>
                  </>
               )
            }}
            footer={
               <TablePagination
                  maxCount={balanceGiveLog?.maxCount ?? 0}
                  page={filters.page ?? 0}
                  onPageChange={(newPage) => { setFilters(prev => ({ ...prev, page: newPage })) }}
                  rowsPerPage={filters.pageSize ?? INITIAL_ROW_COUNT}
                  onRowsPerPageChange={(newRowsPerPage) => {
                     setFilters(prev => ({ ...prev, pageSize: newRowsPerPage, page: 0 }))
                  }}
               />
            }
         />
      </div>
   )
}