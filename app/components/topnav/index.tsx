import { HamburgerMenu } from 'iconsax-reactjs';
import LanguageSwitcher from './language-select';
import Drawer from '@app/components/drawer';
import Notifications from './notifications';
import ProfileDropdown from './profile-dropdown';
import { Link } from 'react-router';

interface TopNavProps {
    title: string
    toggleSidebar: () => void
}

export default function TopNav(props: TopNavProps) {
    return (
        <div className="navbar shadow-sm bg-base-200">
            <button
                onClick={props.toggleSidebar}
                className='btn btn-circle btn-ghost hover:bg-base-content/10 hidden md:flex'
                aria-label='drawer'
            >
                <HamburgerMenu />
            </button>

            <div className="md:hidden">
                <Drawer title={props.title} />
            </div>

            <Link to="/">
                <h5 className="flex flex-row px-4 text-xl antialiased font-semibold whitespace-nowrap">
                    {props.title}
                </h5>
            </Link>

            <div className="flex justify-end items-center w-full">
                <LanguageSwitcher />

                <div className="divider divider-horizontal"></div>

                <div className="flex items-center space-x-4 pr-1">
                    <Notifications />
                    <ProfileDropdown />
                </div>
            </div >
        </div >
    )
}

