import type { AgentInfo } from "@app/services/agent/types";

export function sortCurrencyData(data?: AgentInfo): AgentInfo | undefined {
    if (!data) return undefined

    const sort = <T extends { currency: string }>(arr: T[]): T[] =>
        arr.slice().sort((a, b) => {
            if (a.currency === "KRW") return -1;
            if (b.currency === "KRW") return 1;
            return a.currency.localeCompare(b.currency);
        });

    return {
        ...data,
        agentCurrency: sort(data.agentCurrency),
        userCurrency: sort(data.userCurrency),
        subordinateAgentCurrency: sort(data.subordinateAgentCurrency),
    };
}