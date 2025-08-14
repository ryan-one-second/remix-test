import { ICON_BASE_SIZE } from "@app/constants/sizes";
import { useDirection } from "@app/hooks/use-direction";
import { clsx } from "../../utils/clsx"
import { InfoCircle } from "iconsax-reactjs";


interface Props {
    infos: string[]
}
export default function InfoToolTip(props: Props) {
    const dir = useDirection();

    return (
        <div
            className={clsx(
                'tooltip',
                dir === 'rtl' ? 'tooltip-right' : 'tooltip-left'
            )}
        >
            <ul className="tooltip-content text-start text-sm text-base-content/80 space-y-2 list-disc px-6 my-5">
                {
                    props.infos.map((info, index) => {
                        return <li key={index}>{info}</li>
                    })
                }
            </ul>
            <InfoCircle size={ICON_BASE_SIZE} className="cursor-help text-info" />
        </div>
    )
}