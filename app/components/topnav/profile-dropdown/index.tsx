import { ICON_BASE_SIZE } from "@app/constants/sizes"
import { useAgentStore } from "@app/stores/agent/store"
import { Logout, Profile, User, WalletMoney } from "iconsax-reactjs"
import { useEffect, useRef, useState } from "react"
import MoneyViewer from "./money-viewer"
import { useDirection } from "@app/hooks/use-direction"
import { AnimatePresence, motion } from "framer-motion"
import { useTranslation } from "react-i18next"
import { signOut } from "@app/utils/signOut"
import { Link } from "react-router"
import { clsx } from "@app/utils/clsx"

export default function ProfileDropdown() {
    const { t } = useTranslation()
    const info = useAgentStore((state) => state.info)
    const [moneyViewOpened, setMoneyViewOpened] = useState<boolean>(false)
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const direction = useDirection()

    async function handleLogout() {
        await signOut();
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
        <>
            <div ref={dropdownRef} className="relative">
                <button
                    onClick={() => setOpen(prev => !prev)}
                    className="btn btn-circle btn-ghost hover:bg-base-content/10"
                    aria-label='profile'
                >
                    <User size={ICON_BASE_SIZE} className="base-content" />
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
                            <li>
                                <Link
                                    to={`/accounts/${info?.agentid}`}
                                    className='flex items-center gap-2 p-3 mt-auto text-sm'
                                    onClick={() => setOpen(false)}
                                >
                                    <Profile size={ICON_BASE_SIZE} className="w-6" />
                                    <span>{t('view_account')}</span>
                                </Link>
                            </li>

                            <li>
                                <button
                                    onClick={() => {
                                        setMoneyViewOpened(true)
                                        setOpen(false)
                                    }}
                                    className="flex items-center gap-2 p-3 mt-auto text-sm"
                                >
                                    <WalletMoney size={ICON_BASE_SIZE} className="w-6" />
                                    <span>{t('money')}</span>
                                </button>
                            </li>

                            <div className="divider h-0"></div>
                            <li>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 p-3 mt-auto text-sm text-error hover:text-error-content hover:bg-error"
                                >
                                    <Logout size={ICON_BASE_SIZE} className="w-6" />
                                    <span>{t('sign_out')}</span>
                                </button>
                            </li>
                        </motion.ul>
                    )}
                </AnimatePresence>
            </div>

            <MoneyViewer
                open={moneyViewOpened}
                onClose={() => setMoneyViewOpened(false)}
                money={info?.agentCurrency ?? []}
            />
        </>
    )
}