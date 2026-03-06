import {
    ShieldCheckIcon,
    ZapIcon,
    GlobeIcon,
    CreditCardIcon,
    TrendingUpIcon,
    SmartphoneIcon
} from 'lucide-react';

export const featuresData = [
    {
        icon: <ShieldCheckIcon className="w-6 h-6 text-indigo-400" />,
        title: 'Bank-Grade Security',
        desc: 'Your assets are protected by AES-256 encryption and multi-factor biometric authentication.'
    },
    {
        icon: <ZapIcon className="w-6 h-6 text-indigo-400" />,
        title: 'Instant Transfers',
        desc: 'Send money globally in seconds with zero hidden fees and real-time exchange rates.'
    },
    {
        icon: <TrendingUpIcon className="w-6 h-6 text-indigo-400" />,
        title: 'Smart Investing',
        desc: 'Grow your wealth with automated portfolios and high-yield savings accounts up to 4.5% APY.'
    }
];

export const plansData = [
    {
        id: 'standard',
        name: 'Standard',
        price: '$0',
        desc: 'Essential banking for daily life.',
        credits: 'forever',
        features: [
            'Virtual Debit Card',
            'No-fee local transfers',
            'Basic spending analytics',
            'Standard customer support',
            'Apple & Google Pay'
        ]
    },
    {
        id: 'gold',
        name: 'Gold',
        price: '$9',
        desc: 'Unlock higher limits and rewards.',
        credits: 'monthly',
        features: [
            'Physical Metal Card',
            '1.5% Cashback on all spend',
            'Free global ATM withdrawals',
            'Travel insurance included',
            'Priority 24/7 support'
        ],
        popular: true
    },
    {
        id: 'platinum',
        name: 'Platinum',
        price: '$29',
        desc: 'The ultimate financial status.',
        credits: 'monthly',
        features: [
            'Exclusive Platinum Card',
            'Unlimited Lounge access',
            'Dedicated Wealth Manager',
            '0% Foreign exchange fees',
            'Premium concierge service'
        ]
    }
];

export const faqData = [
    {
        question: 'How secure is QOZZBANK?',
        answer: 'We use military-grade encryption and are fully compliant with PCI-DSS standards. Your funds are insured up to $250,000 through our partner banking network.'
    },
    {
        question: 'Can I use my card abroad?',
        answer: 'Absolutely. QOZZBANK cards work in over 200 countries. Gold and Platinum members enjoy zero-fee currency exchange at the interbank rate.'
    },
    {
        question: 'How does the 4.5% APY work?',
        answer: 'Interest is calculated daily and paid out monthly into your Savings Vault. There are no minimum balance requirements or lock-up periods.'
    },
    {
        question: 'How do I open an account?',
        answer: 'Simply download the app, provide a valid ID, and complete our 2-minute biometric verification. Your account will be dashboard instantly.'
    }
];

export const footerLinks = [
    {
        title: "Products",
        links: [
            { name: "Checking Account", url: "#" },
            { name: "Savings Vaults", url: "#" },
            { name: "Investments", url: "#" },
            { name: "Crypto", url: "#" }
        ]
    },
    {
        title: "Company",
        links: [
            { name: "About Us", url: "#" },
            { name: "Security", url: "#" },
            { name: "Careers", url: "#" },
            { name: "Newsroom", url: "#" }
        ]
    },
    {
        title: "Legal",
        links: [
            { name: "Privacy Policy", url: "#" },
            { name: "Terms of Service", url: "#" },
            { name: "Cookie Policy", url: "#" }
        ]
    }
];