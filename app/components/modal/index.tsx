import { useEffect, useRef } from "react"

interface Size {
    width?: number
    height?: number
}

interface Props {
    key?: string
    open: boolean
    title?: string
    body: React.ReactNode
    actions?: React.ReactNode
    size?: Size
    onClose?: () => void
}

export default function Modal(props: Props) {
    const dialogRef = useRef<HTMLDialogElement | null>(null)
    const startedInsideRef = useRef(false);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handlePointerDown = (event: PointerEvent) => {
            const modalBox = dialog.querySelector('.modal-box');
            startedInsideRef.current = modalBox?.contains(event.target as Node) ?? false;
        };

        const handlePointerUp = (event: PointerEvent) => {
            const modalBox = dialog.querySelector('.modal-box');
            const endedInside = modalBox?.contains(event.target as Node) ?? false;

            // Only close if press started and ended outside the modal
            if (!startedInsideRef.current && !endedInside) {
                handleDialogClose();
            }
        };

        if (props.open) {
            if (!dialog.open) {
                dialog.showModal();
                document.body.classList.add("modal-open");
            }

            document.addEventListener("pointerdown", handlePointerDown);
            document.addEventListener("pointerup", handlePointerUp);
        } else {
            if (dialog.open) {
                dialog.close();
                document.body.classList.remove("modal-open");
            }

            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("pointerup", handlePointerUp);
        }

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("pointerup", handlePointerUp);
        };
    }, [props.open]);

    function handleDialogClose() {
        document.body.classList.remove("modal-open");
        props.onClose?.();
    };

    return (
        <dialog
            ref={dialogRef}
            id={props.key ?? 'open_modal'}
            className="modal"
            onClose={handleDialogClose}
        >
            <div
                className='modal-box w-11/12 sm:w-4/5 md:w-1/2 lg:w-2/5 xl:w-1/3 max-w-5xl'
                style={{ width: props.size?.width, height: props.size?.height }}
            >
                {props.title && <h3 className="font-bold text-base mb-4">{props.title}</h3>}
                {props.body}
                <div className="modal-action">
                    {props.actions}
                </div>
            </div>
        </dialog>
    )
}