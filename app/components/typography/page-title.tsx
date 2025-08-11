interface Props {
    title: string
    description?: string
}

export default function PageTitle(props: Props) {
    return (
        <div className="mb-5 space-y-2">
            <h1 id="page-title" className="text-base md:text-lg font-semibold">
                {props.title}
            </h1>
            {props.description && (
                <p className='text-sm'>{props.description}</p>
            )}
        </div>
    );
}