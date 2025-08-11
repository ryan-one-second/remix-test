import type { LoaderFunctionArgs, MetaArgs } from "react-router";
import Dashboard from "@app/pages/dashboard";
import { requireUser } from "@app/services/auth.server";
import { getBeginEndDate } from "@app/utils/date";
import { INITIAL_ROW_COUNT } from "@app/constants/pagination";
import { useStatsStore } from "@app/stores/stats/store";
import { useShallow } from "zustand/react/shallow";
import useStateWithUrlParams from "@app/hooks/use-state-with-url-params";
import type { StatAgentDay, StatAgentDayParams } from "@app/services/stats/types";
import type { User } from "@app/services/session.server";

export function meta({ }: MetaArgs) {
    return [
        { title: "Page" },
        { name: "description", content: "Hello" },
    ];
}

type LoaderData = {
    user: User
    storeResults: [
        StatAgentDay | null,
        StatAgentDay | null,
        boolean,
        (data: StatAgentDayParams) => Promise<void>,
        (data: StatAgentDayParams) => Promise<unknown>
    ]
    filters: [
        StatAgentDayParams,
        React.Dispatch<React.SetStateAction<StatAgentDayParams>>,
        (params: Partial<StatAgentDayParams>) => void
    ]
}

export async function loader({ request }: LoaderFunctionArgs): Promise<LoaderData> {
    const user = await requireUser(request);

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

    await Promise.all([
        getStatAgentDay(filters),
        getStatAgentDayAll({
            targetAgentId: filters.targetAgentId,
            begin: filters.begin,
            end: filters.end
        }),
    ]);

    return {
        user,
        storeResults: [agentDayStats, agentDayStatsAll, agentDayStatsLoading, getStatAgentDay, getStatAgentDayAll],
        filters: [filters, setFilters, updateUrl],
    }
}

export default Dashboard;
