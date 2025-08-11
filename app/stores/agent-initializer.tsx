import { type ReactNode, useEffect } from 'react';
import { useAgentStore } from '@app/stores/agent/store';
import { useGameStore } from './game/store';
import { useShallow } from 'zustand/react/shallow';

interface Props {
    isAuthenticated: boolean
    children: ReactNode
}

export default function AgentInitializer({ isAuthenticated, children }: Props) {
    const [getInfo, getAgentList, resetAgentInfo] = useAgentStore(useShallow((state) => [
        state.getInfo,
        state.getAgentList,
        state.resetAgentInfo,
    ]))
    const getGameFilterOptions = useGameStore((state) => state.getGameFilterOptions)

    useEffect(() => {
        if (isAuthenticated) {
            (async () => {
                await getInfo();
                await getAgentList();
                await getGameFilterOptions();
            })();
        } else {
            resetAgentInfo()
        }
    }, [isAuthenticated]);

    return <>{children}</>;
}
