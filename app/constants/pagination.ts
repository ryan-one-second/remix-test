export const INITIAL_ROW_COUNT = 20 as const

export const ROWS_PER_PAGE = [10, INITIAL_ROW_COUNT, 25, 30] as const

export type TableRowCount = (typeof ROWS_PER_PAGE)[number]