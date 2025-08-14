import React, { useState } from "react"
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown2 } from "iconsax-reactjs";
import { useTranslation } from "react-i18next";
import { clsx } from "../../utils/clsx"

/**
* ⚠️ Either `onRowClick` or `renderCollapseRow` may be defined — but not both.
*/
type ExclusiveProps<T> =
    | { onRowClick: (row: T, index: number) => void; renderCollapseRow?: never }
    | { onRowClick?: never; renderCollapseRow: (row: T, index: number) => React.ReactNode }
    | { onRowClick?: never; renderCollapseRow?: never };


type TableProps<T = any> = ExclusiveProps<T> & {
    data: T[]
    head?: string[]
    rowCountHeader?: string
    customHead?: React.ReactNode
    centerItems?: boolean
    footer?: React.ReactNode
    footerColSpan?: number
    loading?: boolean
    fixedRowCount?: number
    columnCount?: number
    renderRow: (row: T, index: number) => React.ReactNode
}

export default function Table<T>(props: TableProps<T>) {
    const { t } = useTranslation()

    const placeholdersCount = props.fixedRowCount && !props.loading && props.data.length < props.fixedRowCount
        ? props.fixedRowCount - props.data.length
        : 0

    let columnCount = props.columnCount ?? props.head?.length ?? 0;
    if (props.fixedRowCount) {
        columnCount = (props.head?.length ?? props.columnCount ?? 0) + (props.rowCountHeader ? 1 : 0);
    }

    const [openRow, setOpenRow] = useState<number | null>(null)

    return (
        <div className="overflow-x-auto rounded-box border border-base-content/10 bg-base-100">
            <table className="table">
                <thead className={clsx('bg-base-200', props.centerItems ? 'text-center' : '')}>
                    {props.customHead ? (
                        props.customHead
                    ) : (
                        <tr>
                            {props.rowCountHeader && <th key={'rowCountHeader'}>{props.rowCountHeader}</th>}
                            {props.renderCollapseRow && <th />}
                            {props.head?.map((colName, index) => (
                                <th key={index}>{colName}</th>
                            ))}
                        </tr>
                    )}
                </thead>
                <tbody className={clsx(props.centerItems ? 'text-center' : '')}>
                    {
                        props.loading ? (
                            // LOADING: skeletons for each row/column
                            [...Array(props.fixedRowCount ?? 20)].map((_, rowIndex) => (
                                <tr className="h-14" key={`loading-${rowIndex}`}>
                                    {[...Array(columnCount + (props.renderCollapseRow ? 1 : 0))].map((_, colIndex) => (
                                        <td key={colIndex}>
                                            {props.renderCollapseRow && colIndex === 0 ? (
                                                ''
                                            ) : (
                                                <div className="skeleton w-full h-4"></div>
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : props.data.length === 0 ? (
                            // NO DATA: placeholders with "--"
                            <>
                                <tr className="h-14">
                                    <td
                                        colSpan={columnCount + (props.renderCollapseRow ? 1 : 0)}
                                        className="text-center font-semibold"
                                    >
                                        {t('no_data_available')}
                                    </td>
                                </tr>
                                {[...Array((props.fixedRowCount ?? 20) - 1)].map((_, rowIndex) => (
                                    <tr className="h-14" key={`nodata-${rowIndex}`}>
                                        {[...Array(columnCount + (props.renderCollapseRow ? 1 : 0))].map((_, colIndex) => (
                                            <td key={colIndex}>
                                                {props.renderCollapseRow && colIndex === 0 ? '' : '--'}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </>
                        ) : (
                            <>
                                {props.data.map((row, index) => (
                                    <React.Fragment key={index}>
                                        <tr
                                            dir="ltr"
                                            key={index}
                                            className={clsx(
                                                'hover:bg-base-content/5',
                                                'h-14',
                                                props.renderCollapseRow && openRow === index && 'bg-base-content/5',
                                            )}
                                            onClick={() => {
                                                if (props.onRowClick) {
                                                    props.onRowClick(row, index)
                                                } else if (props.renderCollapseRow) {
                                                    setOpenRow((prev) => (prev === index ? null : index))
                                                }
                                            }}
                                        >
                                            {props.rowCountHeader && <td>{index + 1}</td>}
                                            {props.renderCollapseRow && (
                                                <td className="cursor-pointer text-xl" onClick={(e) => {
                                                    e.stopPropagation()
                                                    setOpenRow((prev) => (prev === index ? null : index))
                                                }}>
                                                    <motion.div
                                                        className="flex justify-center items-center h-full"
                                                        animate={{ rotate: openRow === index ? 180 : 0 }}
                                                        transition={{ duration: 0.1, ease: "linear" }}
                                                    >
                                                        <ArrowDown2 size={20} />
                                                    </motion.div>
                                                </td>
                                            )}
                                            {props.renderRow(row, index)}
                                        </tr>

                                        <AnimatePresence initial={false}>
                                            {props.renderCollapseRow && openRow === index && (
                                                <tr className='bg-base-content/5'>
                                                    <td colSpan={columnCount + 1}>
                                                        <motion.div
                                                            key={`collapse-${index}`}
                                                            initial={{ height: 0 }}
                                                            animate={{ height: "auto" }}
                                                            exit={{ height: 0, transition: { duration: 0.3, ease: "linear" } }}
                                                            transition={{ duration: 0.3, ease: "linear" }}
                                                            className="text-left overflow-hidden bg-base-200"
                                                        >
                                                            {props.renderCollapseRow(row, index)}
                                                        </motion.div>
                                                    </td>
                                                </tr>
                                            )}
                                        </AnimatePresence>
                                    </React.Fragment>
                                ))}
                                {[...Array(placeholdersCount)].map((_, i) => (
                                    <tr className={clsx('hover:bg-base-content/5', 'h-14')} key={`placeholder-${i}`}>
                                        {[...Array(columnCount + (props.renderCollapseRow ? 1 : 0))].map((_, colIndex) => (
                                            <td key={colIndex}>
                                                {props.rowCountHeader && colIndex === 0
                                                    ? props.data.length + i + 1
                                                    : '--'}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </>

                        )
                    }
                </tbody>
                {props.footer && (
                    <tfoot>
                        <tr>
                            <td colSpan={props.footerColSpan ?? props.head?.length ?? 20}>
                                {props.footer}
                            </td>
                        </tr>
                    </tfoot>
                )}
            </table>
        </div>
    )
}