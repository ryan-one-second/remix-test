import { BUTTON_WIDTH } from "@app/constants/sizes"
import { clsx } from "../../utils/clsx"

interface Props {
    label: string
    onClick: () => void
    loading?: boolean
    fullWidth?: boolean
    className?: string
    color?: 'btn-neutral' | 'btn-primary' | 'btn-secondary' | 'btn-accent' | 'btn-info' | 'btn-success' | 'btn-warning' | 'btn-error' | ''
    style?: 'btn-outline' | 'btn-dash' | 'btn-soft' | 'btn-ghost' | 'btn-link'
    size?: 'btn-xs' | 'btn-sm' | 'btn-md' | 'btn-lg' | 'btn-xl'
    disabled?: boolean
}

export default function Button(props: Props) {
    const { label, onClick, loading, fullWidth, className, color, style, size, disabled } = props
    return (
        <button
            className={clsx(
                'btn px-8',
                className,
                color ?? 'btn-primary',
                fullWidth && 'btn-block',
                style,
                size,
            )}
            aria-label={label}
            style={{ minWidth: BUTTON_WIDTH }}
            disabled={disabled || loading}
            onClick={onClick}
        >

            {loading ? (
                <span className="loading loading-spinner" />
            ) : (
                label
            )}
        </button>
    )
}