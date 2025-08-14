import { ICON_BASE_SIZE } from '@app/constants/sizes';
import { navLinks } from '@app/constants/nav-links';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';
import { clsx } from '@app/utils/clsx';

interface SideNavProps {
    isOpen: boolean
}

export default function SideNav(props: SideNavProps) {
    const { t } = useTranslation()
    const location = useLocation();
    const pathname = location.pathname;
    const [openMenus, setOpenMenus] = useState<string[]>([]);
    const [dir, setDir] = useState<string>(typeof window !== 'undefined' ? document.dir : 'ltr');
    const [disableTransition, setDisableTransition] = useState(false);

    useEffect(() => {
        const observer = new MutationObserver(() => {
            const newDir = document.dir;
            setDisableTransition(true); // Temporarily disable transitions
            setDir(newDir);

            // Re-enable transition after short delay
            setTimeout(() => setDisableTransition(false), 50);
        });

        if (typeof window !== 'undefined') {
            observer.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] });
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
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
        <div className={clsx(
            'h-screen flex-col bg-base-200 md:flex w-64',
            !disableTransition && 'transition-all duration-300',
            dir === 'rtl'
                ? props.isOpen ? 'translate-x-0' : 'translate-x-full'
                : props.isOpen ? 'translate-x-0' : '-translate-x-full'
        )}>

            <nav className='scrollbox flex flex-col flex-grow overflow-y-auto space-y-1 py-8 px-2'>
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
    );
}

