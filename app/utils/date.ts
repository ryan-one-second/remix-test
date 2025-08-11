export function formatDateNumber(dateNum: number): string {
    const dateStr = dateNum.toString();
    const year = dateStr.slice(0, 4);
    const month = dateStr.slice(4, 6);
    const day = dateStr.slice(6, 8);
    return `${year}-${month}-${day}`;
}

export function formatDateYMD({ date, hasSeparator = false }: { date: Date, hasSeparator?: boolean }) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return hasSeparator ? `${y}-${m}-${d}` : `${y}${m}${d}`;
};

export function formatDateFromNumber(dateNumber: number): Date {
    // Convert number to string and extract year, month, and day
    const dateString = dateNumber.toString();
    if (dateString.length !== 8) {
        throw new Error("Invalid date format. Expected YYYYMMDD.");
    }

    const year = parseInt(dateString.substring(0, 4), 10);
    const month = parseInt(dateString.substring(4, 6), 10) - 1; // Month is zero-based
    const day = parseInt(dateString.substring(6, 8), 10);

    return new Date(year, month, day);
}

export function displayDate(timestamp: string | null | undefined) {
    if (!timestamp) {
        return '--'
    }

    const [date, timePart] = timestamp.split('T');
    const time = timePart.split('.')[0];
    return `${date} ${time}`;
}

export const getBeginEndDate = () => {
    // Format: 20250329 (yyyyMMdd)
    // begin: first day of previous month
    // end: last day of next month

    const now = new Date();
    const beginDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endDate = new Date(now.getFullYear(), now.getMonth() + 2, 0);

    return {
        begin: Number(formatDateYMD({ date: beginDate })),
        end: Number(formatDateYMD({ date: endDate })),
    }
}