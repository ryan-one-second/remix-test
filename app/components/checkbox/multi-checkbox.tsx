import { useState } from 'react'

interface Props {
    label: string
    options: string[]
    onChange: (values: string[]) => void
}

export default function MultiCheckbox(props: Props) {
    const [selected, setSelected] = useState<string[]>([])

    function toggle(value: string) {
        const newSelected = selected.includes(value)
            ? selected.filter(v => v !== value)
            : [...selected, value]

        setSelected(newSelected)
        props.onChange(newSelected)
    }

    return (
        <fieldset className="fieldset flex flex-col">
            <legend className="fieldset-legend font-medium">{props.label}</legend>
            <div className="flex flex-wrap gap-5 ml-1">
                {props.options.map(option => (
                    <label key={option} className="label">
                        <input
                            type="checkbox"
                            className="checkbox"
                            checked={selected.includes(option)}
                            onChange={() => toggle(option)}
                        />
                        <span className='text-base-content'>{option}</span>
                    </label>
                ))}
            </div>
        </fieldset>
    )
}
