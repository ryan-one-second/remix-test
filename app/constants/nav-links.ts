import { Element4, Message, Game, Setting2, UserOctagon, Profile2User, Chart1, Code1 } from 'iconsax-reactjs';

export const navLinks = [
    { name: 'dashboard', href: '/dashboard', icon: Element4 },
    { name: 'customer_support', href: '/customer-support', icon: Message },
    { name: 'game_list', href: '/game-list', icon: Game },
    {
        name: 'settings',
        icon: Setting2,
        sublink: [
            { name: 'gametype_specific_settings', href: '/settings/gametype-specific-settings' },
            { name: 'subtype_specific_settings', href: '/settings/subtype-specific-settings' },
            { name: 'brand_specific_settings', href: '/settings/brand-specific-settings' },
            { name: 'game_specific_settings', href: '/settings/game-specific-settings' },
        ]
    },

    {
        name: 'agent',
        icon: UserOctagon,
        sublink: [
            { name: 'agent_list', href: '/agent/agent-list' },
            { name: 'recharge_request', href: '/agent/recharge-request' },
            { name: 'transaction_history', href: '/agent/transaction-history' },
            { name: 'charging_records', href: '/agent/charging-records' },
        ]
    },

    {
        name: 'user',
        icon: Profile2User,
        sublink: [
            { name: 'user_list', href: '/user/user-list' },
            { name: 'betting_history', href: '/user/betting-history' },
        ]
    },

    {
        name: 'statistics',
        icon: Chart1,
        sublink: [
            { name: 'revenue_status', href: '/statistics/revenue-status' },
            { name: 'user_settlement', href: '/statistics/user-settlement' },
            { name: 'settlement', href: '/statistics/settlement' },
        ]
    },

    {
        name: 'developer',
        icon: Code1,
        sublink: [
            { name: 'transfer_api', href: '/developer/transfer-api' },
            { name: 'seamless_api', href: '/developer/seamless-api' },
            { name: 'status_code', href: '/developer/status-code' },
        ]
    },
];

