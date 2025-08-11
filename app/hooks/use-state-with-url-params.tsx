import { useCallback, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';

export default function useStateWithUrlParams<T extends Record<string, any>>(
    initialState: T,
    excludeKeys: (keyof T)[] = ['page', 'pageSize'],
) {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams] = useSearchParams();

    const getInitialState = useCallback((): T => {
        const state = { ...initialState };

        for (const key in initialState) {
            if (excludeKeys.includes(key)) continue;

            const urlValue = searchParams.get(key);
            if (urlValue !== null) {
                const defaultValue = initialState[key];
                let parsedValue: unknown = urlValue;

                if (typeof defaultValue === 'number') {
                    const num = Number(urlValue);
                    parsedValue = isNaN(num) ? defaultValue : num;

                } else if (typeof defaultValue === 'boolean') {
                    parsedValue = urlValue === 'true';

                } else if (
                    typeof defaultValue === 'string' &&
                    /^\d{4}-\d{2}-\d{2}$/.test(urlValue) // matches YYYY-MM-DD
                ) {
                    // Determine whether it's a "startDate" or "endDate"
                    const isEnd = /end/i.test(key); // crude but works for "endDate", etc.
                    parsedValue = `${urlValue}T${isEnd ? '23:59:59.999Z' : '00:00:00.000Z'}`;
                }

                state[key as keyof T] = parsedValue as T[typeof key];
            }
        }

        return state;
    }, [initialState, searchParams, excludeKeys]);


    const [state, setState] = useState<T>(getInitialState);

    const updateUrl = () => {
        const params = new URLSearchParams();

        for (const key in state) {
            if (excludeKeys.includes(key)) continue;

            const value = state[key];
            if (value !== '' && value !== null && value !== undefined && value !== 'all') {
                let paramValue: string;
                if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
                    paramValue = value.slice(0, 10); // keep only YYYY-MM-DD
                } else {
                    paramValue = String(value);
                }
                params.set(key, paramValue.trim());
            }
        }

        const search = params.toString();
        navigate(`${location.pathname}?${search}`, { replace: true });
    };

    return [state, setState, updateUrl] as const;
}
