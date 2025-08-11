import { useEffect, useState } from 'react';

export function useDirection() {
    const [dir, setDir] = useState<string>(
        typeof window !== 'undefined' ? document.dir : 'ltr'
    );

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const observer = new MutationObserver(() => {
            setDir(document.dir);
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['dir'],
        });

        return () => observer.disconnect();
    }, []);

    return dir;
}
