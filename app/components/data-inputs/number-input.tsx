import { SELECT_WIDTH } from "@app/constants/sizes"
import { useState } from "react"

export interface NumberInputProps {
    label?: string
    value: number | null
    placeholder?: string
    maxDigits?: number
    onChange: (value: number | null) => void
    validator?: (value: number | null) => string | null
}

export default function NumberInput(props: NumberInputProps) {
    const { label, value, placeholder, onChange, validator, maxDigits } = props

    const [touched, setTouched] = useState(false)
    const errorMessage = touched && validator ? validator(value) : null

    const inputElement = (
        <input
            type="text"
            className="input w-full"
            value={typeof value === 'number' ? value.toLocaleString() : ''}
            placeholder={placeholder}
            style={{ minWidth: SELECT_WIDTH }}
            onChange={e => {
                let raw = e.target.value.replace(/[^0-9]/g, '');

                if (maxDigits !== undefined && raw.length > maxDigits) {
                    raw = raw.slice(0, maxDigits);
                }

                onChange(raw === '' ? null : Number(raw));
            }}
            onBlur={() => setTouched(true)}
        />
    )

    return label ? (
        <fieldset className="fieldset flex flex-col">
            <legend className="fieldset-legend font-medium">{label}</legend>
            {inputElement}
            {errorMessage && <p className="label text-error">{errorMessage}</p>}
        </fieldset>
    ) : (
        <label className="floating-label">
            <span>{placeholder}</span>
            {inputElement}
            {errorMessage && <p className="label text-xs text-error">{errorMessage}</p>}
        </label>
    )
}