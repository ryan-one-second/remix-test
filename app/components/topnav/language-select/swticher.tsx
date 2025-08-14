import TranslateIcon from '@app/components/custom-icons/translate'
import { localeNames, type Locale } from '@app/constants/locale'
import { useDirection } from '@app/hooks/use-direction';
import { clsx } from '@app/utils/clsx';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFetcher } from 'react-router';

type Props = {
    defaultValue: string;
    locales: readonly Locale[];
};

export function LocaleSwitcher({ defaultValue, locales }: Props) {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const direction = useDirection()
    const { i18n } = useTranslation();
    const fetcher = useFetcher();


    function onChange(value: Locale) {
        const locale = value as Locale;
        i18n.changeLanguage(locale);

        fetcher.submit({ lang: locale }, { method: "post", action: "/set-lang" });
        setOpen(false);
    }

    // Close dropdown on outside click
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div ref={dropdownRef} className="relative">
            <button
                onClick={() => setOpen(prev => !prev)}
                className="btn btn-circle btn-ghost hover:bg-base-content/10"
                aria-label='translation'
            >
                <TranslateIcon />
            </button>
            <AnimatePresence>
                {open && (
                    <motion.ul
                        initial={{ opacity: 0, scale: 0.95, y: -5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className={clsx(
                            "absolute w-52 menu bg-base-200 rounded-box shadow z-50 p-2",
                            direction === 'ltr' ? 'right-0' : 'left-0'
                        )}
                    >
                        {locales.map(lang => (
                            <li key={lang}>
                                <button
                                    className={`w-full text-left ${lang === defaultValue ? 'font-bold menu-active' : ''}`}
                                    onClick={() => onChange(lang)}
                                >
                                    <span className="font-bold text-xs text-base-content/50 pr-4">{lang.toUpperCase()}</span>
                                    <span>{localeNames[lang]}</span>
                                </button>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    )
}