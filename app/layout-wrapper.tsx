import SideNav from '@app/components/sidenav';
import TopNav from '@app/components/topnav';
import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { useLocation } from 'react-router';
import { clsx } from './utils/clsx';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const location = useLocation();
    const pathname = location.pathname;

    // Start with null to indicate "unknown" sidebar state (server and initial client)
    const [sidebarOpen, setSidebarOpen] = useState<boolean | null>(null);

    // Only read localStorage on client side, after hydration
    useEffect(() => {
        const storedValue = localStorage.getItem('sidebarOpen');
        if (storedValue !== null) {
            setSidebarOpen(storedValue === 'true');
        } else {
            // fallback default state if nothing stored
            setSidebarOpen(true);
        }
    }, []);

    // Persist sidebar state to localStorage on changes
    useEffect(() => {
        if (sidebarOpen !== null) {
            localStorage.setItem('sidebarOpen', sidebarOpen.toString());
        }
    }, [sidebarOpen]);

    // While sidebarOpen is unknown, render nothing or a placeholder to avoid hydration mismatch
    if (sidebarOpen === null) {
        return null; // or a spinner/loading UI
    }

    if (pathname === '/login') {
        return (
            <div className="flex-grow overflow-y-auto antialiased scrollbar-thin">
                {children}
            </div>
        );
    }

    return (
        <div className="flex h-screen w-full overflow-hidden md:overflow-x-auto">
            <div
                className={clsx(
                    'hidden md:block transition-all duration-300',
                    sidebarOpen ? 'w-64' : 'w-0'
                )}
            >
                <SideNav isOpen={sidebarOpen} />
            </div>

            <div className="flex flex-col flex-grow w-full">
                <TopNav title='One Second' toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
                <div className="flex-grow overflow-y-auto antialiased scrollbar-thin bg-base-300">
                    {children}
                    <Toaster reverseOrder={true} toastOptions={{
                        style: { background: 'var(--color-neutral)', color: 'var(--color-neutral-content)' },
                        success: { iconTheme: { primary: 'var(--color-success)', secondary: 'var(--color-success-content)' } },
                        error: { iconTheme: { primary: 'var(--color-error)', secondary: 'var(--color-error-content)' } },
                    }} />
                </div>
            </div>
        </div>
    );
}
