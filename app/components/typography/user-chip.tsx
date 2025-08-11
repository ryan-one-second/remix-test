interface Props {
    userid: string
}

export default function UserChip(props: Props) {
    return (
        <div className="badge user-chip-bg text-base-content font-medium">
            {props.userid}
        </div>
    );
}