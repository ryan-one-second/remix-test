import { DATE_PICKER_WIDTH } from "@app/constants/sizes"
import { formatDateYMD } from "@app/utils/date"
import { useState } from "react"
import { DayPicker, getDefaultClassNames } from "react-day-picker"
import Modal from "../modal";
import { useTranslation } from "react-i18next";

interface DatePickerNumberProps {
    label: string
    timestamp?: string
    onAccept: (date: string) => void
    start?: boolean
}

export default function DatePickerString(props: DatePickerNumberProps) {
    const { label, timestamp, onAccept, start } = props
    const { t } = useTranslation()
    const defaultClassNames = getDefaultClassNames();

    const now = new Date()
    const initialDate = timestamp ? new Date(timestamp) : undefined

    const [open, setOpen] = useState(false)
    const [tempDate, setTempDate] = useState<Date | undefined>(initialDate)
    const [displayMonth, setDisplayMonth] = useState<Date>(initialDate ?? now)

    const handleOpen = () => {
        const parsed = timestamp ? new Date(timestamp) : undefined
        setTempDate(parsed)
        setDisplayMonth(parsed ?? now)
        setOpen(true);
    };

    const handleOkay = () => {
        if (tempDate) {
            const utcDate = new Date(Date.UTC(tempDate.getFullYear(), tempDate.getMonth(), tempDate.getDate()))
            const formattedDate = formatDateYMD({ date: utcDate, hasSeparator: true }) + (start ? 'T00:00:00.000Z' : 'T23:59:59.999Z')
            onAccept(formattedDate)
        }
        setOpen(false);
    };

    return (
        <fieldset className="fieldset">
            <legend className="fieldset-legend font-medium">{label}</legend>
            <button
                className="input input-border"
                style={{ width: DATE_PICKER_WIDTH }}
                onClick={handleOpen}
            >
                {timestamp ? timestamp.split('T')[0] : "YYYY-MM-DD"}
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
                                months_dropdown: `${defaultClassNames.months_dropdown} bg-base-100 text-base`,
                                years_dropdown: `${defaultClassNames.years_dropdown} bg-base-100 text-base`,
                                day: `${defaultClassNames.day} p-0 hover:bg-base-content/5 rounded`,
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