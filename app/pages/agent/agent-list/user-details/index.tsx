
import Button from "@app/components/button/button"
import TextInput from "@app/components/data-inputs/text-input"
import Table from "@app/components/table"
import TablePagination from "@app/components/table/pagination"
import UserChip from "@app/components/typography/user-chip"
import { INITIAL_ROW_COUNT } from "@app/constants/pagination"
import type { AgentBasicInfo, UsersParams } from "@app/services/agent/types"
import { useAgentStore } from "@app/stores/agent/store"
import { formatNumber } from "@app/utils/data"
import { displayDate } from "@app/utils/date"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { useShallow } from "zustand/react/shallow"

interface Props {
    agent: AgentBasicInfo
}

export default function UserDetails(props: Props) {
    const {t} = useTranslation()

    const [users, usersLoading, getUsers] = useAgentStore(useShallow(state => [
        state.users,
        state.usersLoading,
        state.getUsers
    ]))

    const [filters, setFilters] = useState<UsersParams>({
        targetAgentId: props.agent.agentid,
        currency: '',
        search: 'userId',
        find: '',
        page: 0,
        pageSize: INITIAL_ROW_COUNT,
    })

    function search() {
        getUsers({ ...filters, page: 0 })
        setFilters(prev => ({ ...prev, page: 0 }))
    }

    useEffect(() => {
        getUsers(filters)
    }, [filters.page, filters.pageSize])

    return (
        <div>
            <div className='flex flex-wrap items-baseline gap-4 mb-4'>
                <TextInput
                    label={t('user_id')}
                    placeholder={t('enter_user_id')}
                    value={filters.find}
                    onChange={value => setFilters(prev => ({ ...prev, find: value }))}
                    onEnter={search}
                />
                <Button
                    label={t('search')}
                    onClick={search}
                />
            </div>

            <Table
                loading={usersLoading}
                data={users?.users ?? []}
                head={[t('user_id'), t('user_name'), t('currency'), t('balance'), t('reg_date'), t('last_login'), t('last_game'), t('last_vendor')]}
                renderRow={(row) => {
                    return (
                        <>
                            <td><UserChip userid={row.userid} /></td>
                            <td>{row.username}</td>
                            <td>{row.currency}</td>
                            <td>{formatNumber(row.balance)}</td>
                            <td>{displayDate(row.reg_time)}</td>
                            <td>{displayDate(row.last_time)}</td>
                            <td>{row.last_game ? row.last_game : '--'}</td>
                            <td>{row.last_vendor ? row.last_vendor : '--'}</td>
                        </>
                    )
                }}
                footer={
                    <TablePagination
                        maxCount={users?.maxCount ?? 0}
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