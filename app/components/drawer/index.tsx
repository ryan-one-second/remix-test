import { ICON_BASE_SIZE } from "@app/constants/sizes";
import { navLinks } from "@app/constants/nav-links";
import { HamburgerMenu } from 'iconsax-reactjs'
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { clsx } from "../../utils/clsx"

export default function Drawer({ title }: { title: string }) {
    const { t } = useTranslation()
    const location = useLocation();
    const pathname = location.pathname;
    const [openMenus, setOpenMenus] = useState<string[]>([]);

    useEffect(() => {
        const checkbox = document.getElementById('toggle-drawer') as HTMLInputElement;
        if (checkbox) checkbox.checked = false;

        navLinks.forEach(link => {
            if (link.sublink && link.sublink.some(sublink => sublink.href === pathname)) {
                setOpenMenus(prev => {
                    if (!prev.includes(link.name)) {
                        return [...prev, link.name];
                    }
                    return prev;
                });
            }
        });
    }, [pathname]);

    function toggleMenu(name: string) {
        setOpenMenus(prev =>
            prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
        );
    }

    return (
        <div className="drawer">
            <input id="toggle-drawer" type="checkbox" className="drawer-toggle" />

            <div className="drawer-content">
                <label htmlFor="toggle-drawer" className="btn btn-circle btn-ghost drawer-button"><HamburgerMenu size={ICON_BASE_SIZE} /></label>
            </div>

            <div className="drawer-side">
                <label htmlFor="toggle-drawer" aria-label="close sidebar" className="drawer-overlay"></label>

                <div className='h-screen flex flex-col w-64 bg-base-200'>
                    <Link to="/">
                        <div className="pt-5 mb-5 px-4">
                            <h5 className="text-xl antialiased font-semibold">
                                {title}
                            </h5>
                        </div>
                    </Link>

                    <nav className="flex-1 overflow-y-auto space-y-1">
                        {navLinks.map((link) => {
                            const LinkIcon = link.icon;

                            if (link.sublink) {
                                const isActive = link.sublink.some((sublink) => sublink.href === pathname);
                                const isOpen = openMenus.includes(link.name);

                                return (
                                    <ul key={link.name} className="menu p-0 w-full">
                                        <li>
                                            <details
                                                open={openMenus.includes(link.name)}
                                                onToggle={(e) => {
                                                    // Sync openMenus state with user toggle
                                                    if ((e.target as HTMLDetailsElement).open) {
                                                        setOpenMenus(prev => [...prev, link.name]);
                                                    } else {
                                                        setOpenMenus(prev => prev.filter(n => n !== link.name));
                                                    }
                                                }}
                                            >
                                                <summary
                                                    className={clsx(
                                                        'scrollbox-content py-3 px-3 rounded text-sm',
                                                        {
                                                            'bg-neutral': isActive && !isOpen,
                                                            'bg-base-300': isActive && isOpen,
                                                            'hover:hover-bg': !isActive,
                                                            'text-neutral-content/50': isOpen,
                                                        },
                                                    )}
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        toggleMenu(link.name);
                                                    }}
                                                >
                                                    <LinkIcon size={ICON_BASE_SIZE} className="w-6" />
                                                    <span>{t(link.name)}</span>
                                                </summary>
                                                <ul className="ml-6 mt-2 space-y-1">
                                                    {link.sublink.map((sublink) => (
                                                        <Link
                                                            key={sublink.name}
                                                            to={sublink.href}
                                                            className={clsx(
                                                                'scrollbox-content flex items-center rounded gap-2 p-2 text-sm',
                                                                {
                                                                    'bg-neutral cursor-default text-neutral-content': pathname === sublink.href,
                                                                    'hover:bg-base-content/10': pathname !== sublink.href,
                                                                }
                                                            )}
                                                        >
                                                            {t(sublink.name)}
                                                        </Link>
                                                    ))}
                                                </ul>
                                            </details>
                                        </li>
                                    </ul>
                                );
                            }

                            return (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={clsx(
                                        'scrollbox-content flex items-center rounded gap-2 p-3 text-sm',
                                        'text-base-content',
                                        {
                                            'bg-neutral cursor-default text-neutral-content': pathname === link.href,
                                            'hover:bg-base-content/10': pathname !== link.href,
                                        }
                                    )}
                                >
                                    <LinkIcon size={ICON_BASE_SIZE} className="w-6" />
                                    <span>{t(link.name)}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </div>
        </div>
    )
}