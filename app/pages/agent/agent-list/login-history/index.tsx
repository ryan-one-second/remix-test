
// import type { AgentBasicInfo } from "@app/services/agent/types"
// import { useEffect, useState } from "react"
// import { useShallow } from "zustand/react/shallow"

// interface Props {
//     agent: AgentBasicInfo
// }

// export default function LoginHistory(props: Props) {
//     const t = useTranslations()

//     const [loginHistory, loginHistoryLoading, getLoginHistory] = useAuthStore(useShallow(state => [
//         state.loginHistory,
//         state.loginHistoryLoading,
//         state.getLoginHistory,
//     ]))

//     const { begin, end } = getBeginEndDate()

//     const [filters, setFilters] = useState<LoginHistoryParams>({
//         targetAgentId: props.agent.agentid,
//         startDate: formatDateNumber(begin) + 'T00:00:00.000Z',
//         endDate: formatDateNumber(end) + 'T23:59:59.999Z',
//         page: 0,
//         pageSize: INITIAL_ROW_COUNT,
//     })

//     useEffect(() => {
//         getLoginHistory(filters)
//     }, [filters.page, filters.pageSize])

//     return (
//         <div>
//             <div className='flex flex-wrap items-baseline gap-4 mb-4'>
//                 <DatePickerString
//                     start
//                     label={t('begin_date')}
//                     timestamp={filters.startDate}
//                     onAccept={newDate => setFilters(prev => ({ ...prev, startDate: newDate }))}
//                 />

//                 <DatePickerString
//                     label={t('end_date')}
//                     timestamp={filters.endDate}
//                     onAccept={newDate => setFilters(prev => ({ ...prev, endDate: newDate }))}
//                 />

//                 <Button
//                     label={t('search')}
//                     onClick={() => {
//                         getLoginHistory({ ...filters, page: 0 })
//                         setFilters(prev => ({ ...prev, page: 0 }))
//                     }}
//                 />
//             </div>

//             <Table
//                 loading={loginHistoryLoading}
//                 data={loginHistory?.logs ?? []}
//                 head={[t('agent_id'), 'Browser', 'OS', 'IP', t('status'), t('registration_date'),]}
//                 renderRow={(row) => {
//                     return (
//                         <>
//                             <td><AgentChip agentid={row.id} /></td>
//                             <td>{row.browser ? row.browser : '--'}</td>
//                             <td>{row.os ? row.os : '--'}</td>
//                             <td>{row.ip ? row.ip : '--'}</td>
//                             <td>{row.status}</td>
//                             <td>{displayDate(row.regDate)}</td>
//                         </>
//                     )
//                 }}
//                 footer={
//                     <TablePagination
//                         maxCount={loginHistory?.maxCount ?? 0}
//                         page={filters.page ?? 0}
//                         onPageChange={(newPage) => { setFilters(prev => ({ ...prev, page: newPage })) }}
//                         rowsPerPage={filters.pageSize ?? INITIAL_ROW_COUNT}
//                         onRowsPerPageChange={(newRowsPerPage) => {
//                             setFilters(prev => ({ ...prev, pageSize: newRowsPerPage, page: 0 }))
//                         }}
//                     />
//                 }
//             />
//         </div>
//     )
// }