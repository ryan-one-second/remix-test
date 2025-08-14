import { ROWS_PER_PAGE } from "@app/constants/pagination";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

interface Props {
    maxCount: number
    page: number // current page (0-based)
    onPageChange: (newPage: number) => void
    rowsPerPage: number
    onRowsPerPageChange: (newCount: number) => void

}

export default function TablePagination(props: Props) {
    const { t } = useTranslation()

    const { page, onPageChange, maxCount, rowsPerPage: initialRowsPerPage, onRowsPerPageChange } = props
    const [rowsPerPage, setRowsPerPage] = useState<number>(initialRowsPerPage)

    useEffect(() => {
        setRowsPerPage(initialRowsPerPage)
    }, [initialRowsPerPage])


    function handleRowsPerPageChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const newCount = Number(e.target.value);
        setRowsPerPage(newCount)
        onRowsPerPageChange(newCount)
        onPageChange(0)
    }

    function prevPage() {
        if (page > 0) onPageChange(page - 1)
    }

    function nextPage() {
        const maxPage = Math.max(0, Math.ceil(maxCount / rowsPerPage) - 1)
        if (page < maxPage) onPageChange(page + 1)
    }

    // Calculate pagination range
    const start = page * rowsPerPage + 1
    let end = (page + 1) * rowsPerPage
    if (end > maxCount) end = maxCount

    return (
        <div className="flex justify-end items-center gap-x-6">
            <div className="flex items-center gap-x-4">
                <p>{t('rows_per_page')}</p>

                <select
                    value={rowsPerPage}
                    onChange={handleRowsPerPageChange}
                    className="select w-15 h-8 pl-2 text-base border-none shadow-none"
                    aria-label={t('select_option')}
                >
                    {
                        ROWS_PER_PAGE.map(num => (
                            <option key={num} value={num}>{num}</option>
                        ))
                    }
                </select>
            </div>

            <div className="flex items-center gap-x-4">
                <p>{start}-{end} of {maxCount}</p>

                <div className="join">
                    <button
                        className="join-item btn btn-ghost"
                        onClick={prevPage}
                        disabled={page === 0}
                    >
                        {'<'}
                    </button>
                    <button
                        className="join-item btn btn-ghost"
                        onClick={nextPage}
                        disabled={page >= Math.ceil(maxCount / rowsPerPage) - 1}
                    >
                        {'>'}
                    </button>
                </div>
            </div>

        </div>
    )
}