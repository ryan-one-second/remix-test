import { SELECT_WIDTH } from "@app/constants/sizes"
import { isStringArray } from "@app/utils/str"
import { useTranslation } from "react-i18next"

interface Item {
    label: string
    value: string
}

export interface SelectProps {
    options: Item[] | string[] | null | undefined
    value: string
    label?: string
    includeAll?: boolean
    onChange: (value: string) => void
}

export default function Select(props: SelectProps) {
    const { label, options, value, includeAll, onChange } = props
    const { t } = useTranslation()

    const selectElement = (
        <select
            className='select w-full'
            style={{ minWidth: SELECT_WIDTH }}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-label={label || t('select_option')}
        >
            {includeAll ? <option key='all' value='all'>{t('all')}</option> : undefined}
            {
                isStringArray(options)
                    ? (
                        options?.map((data, index) => (
                            <option key={index} value={data}>{data}</option>
                        ))
                    ) :
                    (
                        (options as Item[])?.map((data, index) => (
                            <option key={index} value={data.value}>{data.label}</option>
                        ))
                    )
            }

        </select>
    )

    return label ? (
        <fieldset className="fieldset flex flex-col">
            <legend className="fieldset-legend font-medium">{label}</legend>
            {selectElement}
        </fieldset>
    ) : (
        selectElement
    )

}