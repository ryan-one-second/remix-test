import type { AgentRechargeRequestStatus, HelpStatus } from "@app/services/types";
import { clsx } from "../../utils/clsx"

interface Props {
    status: AgentRechargeRequestStatus | HelpStatus
    label: string
}

export default function StatusChip(props: Props) {
    return (
        <div className={
            clsx(
                "badge text-base-content font-medium",
                props.status === 'complete' ? 'bg-success/30' : undefined,
                props.status === 'remove' ? 'bg-error/30' : undefined,
                props.status === 'reg' ? 'bg-info/30' : undefined,
            )}
        >
            {props.label}
        </div>
    );
}