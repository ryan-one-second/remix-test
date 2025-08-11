import { Link } from "react-router";

interface Props {
    agentid: string
}

export default function AgentChip(props: Props) {
    return (
        <Link
            to={`/accounts/${props.agentid}`}
            className="badge agent-chip-bg text-base-content font-medium hover:underline"
            onClick={(e) => e.stopPropagation()}>
            {props.agentid}
        </Link>
    );
}