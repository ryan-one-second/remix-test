import { DATE_PICKER_WIDTH } from "@app/constants/sizes"
import { formatDateFromNumber, formatDateNumber, formatDateYMD } from "@app/utils/date"
import { useState } from "react"
import { DayPicker, getDefaultClassNames } from "react-day-picker"
import Modal from "../modal";
import { useTranslation } from "react-i18next";

interface DatePickerNumberProps {
    label: string
    timestamp: number
    onAccept: (date: number) => void
}

export default function DatePickerNumber(props: DatePickerNumberProps) {
    const { t } = useTranslation()
    const defaultClassNames = getDefaultClassNames();
    const now = new Date()

    const { label, timestamp, onAccept } = props
    const [open, setOpen] = useState<boolean>(false)

    const [tempDate, setTempDate] = useState<Date | undefined>(
        timestamp ? formatDateFromNumber(timestamp) : undefined
    )

    const [displayMonth, setDisplayMonth] = useState<Date | undefined>(
        timestamp ? formatDateFromNumber(timestamp) : undefined
    )

    const handleOpen = () => {
        const initial = timestamp ? formatDateFromNumber(timestamp) : undefined
        setTempDate(initial)
        setDisplayMonth(initial)
        setOpen(true)
    }

    const handleOkay = () => {
        if (tempDate) {
            onAccept(Number(formatDateYMD({ date: tempDate })))
        }
        setOpen(false)
    }

    return (
        <fieldset className="fieldset">
            <legend className="fieldset-legend font-medium">{label}</legend>
            <button
                className="input input-border"
                style={{ width: DATE_PICKER_WIDTH }}
                onClick={handleOpen}
            >
                {timestamp ? formatDateNumber(timestamp) : 'YYYY-MM-DD'}
            </button>

            <Modal
                open={open}
                onClose={() => setOpen(false)}
                size={{ width: 350 }}
                body={
                    <div className='flex justify-center m-4' dir="ltr">
                        <DayPicker
                            captionLayout="dropdown"
                            mode="single"
                            classNames={{
                                today: 'outline rounded',
                                selected: 'bg-neutral rounded text-neutral-content hover:bg-neutral/100',
                                chevron: `${defaultClassNames.chevron} !fill-base-content`,
                                root: defaultClassNames.root,
                                months_dropdown: `${defaultClassNames.months_dropdown} bg-base-100 text-base flex`,
                                years_dropdown: `${defaultClassNames.years_dropdown} bg-base-100 text-base`,
                                day: `${defaultClassNames.day} p-0 hover:bg-base-content/5 rounded items-center`,
                                day_button: `${defaultClassNames.day_button} p-0`,
                                week: `${defaultClassNames.week} border-none`,
                                weekdays: `${defaultClassNames.week} border-none text-base-content text-xs`,
                            }}
                            month={displayMonth}
                            onMonthChange={(m) => setDisplayMonth(m)}
                            selected={tempDate}
                            onSelect={(date) => setTempDate(date ?? undefined)}
                            startMonth={new Date(now.getFullYear() - 10, 0)}
                            endMonth={new Date(now.getFullYear() + 1, 11, 1)}
                        />
                    </div>
                }
                actions={
                    <>
                        <button className="btn btn-sm" onClick={() => setOpen(false)}>{t('cancel')}</button>
                        <button className="btn btn-sm btn-primary" onClick={handleOkay}>{t('okay')}</button>
                    </>
                }
            />

        </fieldset>
    )
}