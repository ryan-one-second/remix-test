import { SELECT_WIDTH } from "@app/constants/sizes"
import { type HTMLInputTypeAttribute, useState } from "react"

export interface TextInputProps {
    label?: string
    value: string
    type?: HTMLInputTypeAttribute
    placeholder?: string
    disabled?: boolean
    onChange: (value: string) => void
    onEnter?: () => void
    validator?: (value: string | null) => string | null
    trailing?: React.ReactNode
    maxLength?: number
}

export default function TextInput(props: TextInputProps) {
    const [touched, setTouched] = useState(false)
    const errorMessage = touched && props.validator ? props.validator(props.value) : null

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && props.onEnter) {
            props.onEnter()
        }
    }

    let inputElement = (
        <input
            type={props.type ?? 'text'}
            className="input w-full"
            value={props.value}
            autoComplete='off'
            disabled={props.disabled}
            placeholder={props.placeholder}
            style={{ minWidth: SELECT_WIDTH }}
            onChange={(e) => props.onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => setTouched(true)}
            maxLength={props.maxLength}
        />
    )

    if (props.trailing) {
        inputElement = (
            <label className="input w-full">
                <input
                    type={props.type ?? 'text'}
                    className="grow"
                    value={props.value}
                    autoComplete={props.type === 'password' ? 'new-password' : undefined}
                    placeholder={props.placeholder}
                    style={{ minWidth: SELECT_WIDTH }}
                    onChange={(e) => props.onChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={() => setTouched(true)}
                    maxLength={props.maxLength}
                />
                <kbd className="kbd kbd-sm bg-transparent border-none">{props.trailing}</kbd>
            </label>
        )
    }

    return props.label ? (
        <fieldset className="fieldset flex flex-col">
            <legend className="fieldset-legend font-medium">{props.label}</legend>
            {inputElement}
            {errorMessage && <p className="label text-error">{errorMessage}</p>}
        </fieldset>
    ) : (
        <label className="floating-label">
            <span>{props.placeholder}</span>
            {inputElement}
            {errorMessage && <p className="label text-xs text-error">{errorMessage}</p>}
        </label>
    )
}