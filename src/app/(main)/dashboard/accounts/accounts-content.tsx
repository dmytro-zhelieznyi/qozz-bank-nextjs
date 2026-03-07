'use client'

import {useState, useRef, useEffect} from 'react'
import {motion, AnimatePresence} from 'framer-motion'
import {useRouter} from 'next/navigation'
import Link from 'next/link'
import {
    Plus, Landmark, ArrowUpRight, ShieldCheck,
    Snowflake, Ban, X, Loader2, ChevronRight, Wallet, ChevronDown, Check, ArrowRightLeft, Send
} from 'lucide-react'
import {AccountResponse} from "@/api/account.service";
import {UserResponse} from "@/api/user.service";
import {createAccountAction, createTransferAction} from "@/api/account.actions";

const StatusIcon = ({status}: { status: AccountResponse['status'] }) => {
    const s = status?.toLowerCase();
    switch (s) {
        case 'active':
            return <ArrowUpRight className="size-3 text-green-400"/>;
        case 'frozen':
            return <Snowflake className="size-3 text-blue-400"/>;
        case 'inactive':
            return <Ban className="size-3 text-gray-500"/>;
        case 'closed':
            return <ShieldCheck className="size-3 text-red-500"/>;
        default:
            return null;
    }
};

const getUserStatusColor = (status: string) => {
    const s = status?.toLowerCase();
    switch (s) {
        case 'active':
            return 'bg-green-500';
        case 'pending_verification':
            return 'bg-yellow-500';
        case 'blocked':
            return 'bg-red-500';
        default:
            return 'bg-gray-500';
    }
};

export default function AccountsContent({user, accounts}: { user: UserResponse, accounts: AccountResponse[] }) {
    const router = useRouter();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isTransferOpen, setIsTransferOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [isSelectOpen, setIsSelectOpen] = useState(false);
    const [selectedType, setSelectedType] = useState<AccountResponse['accountType']>('Checking');
    const [selectedCurrency, setSelectedCurrency] = useState('USD');
    const selectRef = useRef<HTMLDivElement>(null);

    const [transferData, setTransferData] = useState({
        toIban: '',
        fromIban: '',
        amount: '',
        description: ''
    });

    const accountTypeLabels: Record<AccountResponse['accountType'], string> = {
        Checking: 'Checking Account',
        Savings: 'Savings Account',
        Deposit: 'Term Deposit',
        Credit: 'Credit Line',
        Investment: 'Investment Portfolio',
        Loan: 'Personal Loan'
    };

    useEffect(() => {
        document.body.style.overflow = (isSelectOpen || isModalOpen || isTransferOpen) ? 'hidden' : 'unset';
    }, [isSelectOpen, isModalOpen, isTransferOpen]);

    const formatAmount = (amount: number) => {
        return amount.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    };

    const handleCreateAccount = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const result = await createAccountAction({
            authId: user.authId,
            accountType: selectedType,
            currency: selectedCurrency
        });

        if (result.success) {
            setIsModalOpen(false);
        } else {
            setError(result.error || "Failed to create account");
        }
        setIsLoading(false);
    };

    const handleTransfer = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const result = await createTransferAction({
            toIban: transferData.toIban.trim(),
            fromIban: transferData.fromIban,
            amount: Number(transferData.amount),
            description: transferData.description || `Internal Transfer`
        });

        if (result.success) {
            setIsTransferOpen(false);
            setTransferData({toIban: '', fromIban: '', amount: '', description: ''});
        } else {
            setError(result.error || "Transfer failed");
        }

        setIsLoading(false);
    };

    return (
        <div className="max-w-5xl mx-auto p-4 min-h-screen">
            <style jsx global>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }

                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
                <motion.div initial={{opacity: 0, x: -20}} animate={{opacity: 1, x: 0}}>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Bank Accounts</h1>
                    <p className="text-gray-400 text-sm">Manage your financial portfolio</p>
                </motion.div>

                <div className="flex gap-3 w-full md:w-auto">
                    <motion.button
                        whileHover={{scale: 1.02}} whileTap={{scale: 0.98}}
                        onClick={() => setIsTransferOpen(true)}
                        className="flex-1 md:flex-none bg-white/5 hover:bg-white/10 text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 border border-white/10 transition-colors"
                    >
                        <ArrowRightLeft className="size-4 text-indigo-400"/>
                        Transfer
                    </motion.button>

                    <motion.button
                        whileHover={{scale: 1.05}} whileTap={{scale: 0.95}}
                        onClick={() => setIsModalOpen(true)}
                        className="flex-1 md:flex-none bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-500/20"
                    >
                        <Plus className="size-4"/>
                        New Account
                    </motion.button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                {/* Profile Card - Fixed position logic */}
                <div className="md:sticky md:top-8 z-10">
                    <motion.div
                        initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}}
                        className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center backdrop-blur-sm"
                    >
                        <div className="relative mb-4">
                            <div
                                className="size-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-2xl text-white font-bold shadow-xl">
                                {user.firstName[0]}
                            </div>
                            <div
                                className={`absolute bottom-1 right-1 size-4 rounded-full border-2 border-[#030303] ${getUserStatusColor(user.status)}`}/>
                        </div>
                        <h2 className="text-lg font-bold text-white text-center">{user.firstName} {user.lastName}</h2>
                        <p className="text-xs text-gray-500 mb-6">{user.email}</p>
                        <div className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Total Balance</p>
                            <p className="text-xl font-mono font-bold text-white mt-1">
                                ${formatAmount(accounts.reduce((sum, acc) => sum + acc.availableBalance, 0))}
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Accounts List */}
                <div className="md:col-span-2 space-y-4">
                    {accounts.map((acc, i) => (
                        <Link key={`acc-${acc.iban}-${i}`} href={`/dashboard/accounts/${acc.iban}`} className="block">
                            <motion.div
                                initial={{opacity: 0, x: 20}} animate={{opacity: 1, x: 0}}
                                transition={{delay: i * 0.1}}
                                className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer flex items-center justify-between group"
                            >
                                <div className="flex items-center gap-5">
                                    <div
                                        className="size-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                                        <Landmark className="size-6"/>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold flex items-center gap-2">
                                            {accountTypeLabels[acc.accountType]}
                                            <span
                                                className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-gray-400 uppercase tracking-tighter">{acc.currency}</span>
                                        </h3>
                                        <p className="text-xs text-gray-500 font-mono">•••• {acc.iban.slice(-4)}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-mono font-bold text-white">{formatAmount(acc.balance)}</p>
                                    <div
                                        className="flex items-center justify-end gap-1 text-[10px] mt-1 uppercase font-bold text-gray-500">
                                        <StatusIcon status={acc.status}/>
                                        <span>{acc.status}</span>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* MODAL: MONEY TRANSFER */}
            <AnimatePresence>
                {isTransferOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}
                                    onClick={() => !isLoading && setIsTransferOpen(false)}
                                    className="absolute inset-0 bg-black/80 backdrop-blur-md"/>
                        <motion.div initial={{opacity: 0, scale: 0.95}} animate={{opacity: 1, scale: 1}}
                                    exit={{opacity: 0, scale: 0.95}}
                                    className="relative w-full max-w-md bg-[#0A0A0A] border border-white/10 p-8 rounded-[2.5rem] shadow-2xl overflow-hidden">
                            <button onClick={() => setIsTransferOpen(false)}
                                    className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors z-10">
                                <X className="size-5"/></button>
                            <h2 className="text-2xl font-bold text-white mb-2">Transfer Money</h2>
                            <p className="text-gray-400 text-sm mb-8">Move funds instantly via UUID.</p>

                            <form onSubmit={handleTransfer} className="space-y-6">
                                {error && <div
                                    className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center">{error}</div>}

                                <div className="space-y-2">
                                    <label
                                        className="text-[10px] uppercase tracking-widest text-gray-500 font-black ml-1">From
                                        Account</label>
                                    <select
                                        required value={transferData.fromIban}
                                        onChange={(e) => setTransferData({...transferData, fromIban: e.target.value})}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm outline-none focus:border-indigo-500 transition-colors appearance-none cursor-pointer"
                                    >
                                        <option value="" disabled className="bg-zinc-900">Select source</option>
                                        {accounts.map((acc, idx) => (
                                            <option key={`from-${acc.iban}-${idx}`} value={acc.iban}
                                                    className="bg-zinc-900">
                                                {accountTypeLabels[acc.accountType]} (•••• {acc.iban.slice(-4)})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label
                                        className="text-[10px] uppercase tracking-widest text-gray-500 font-black ml-1">To
                                        Account ID (UUID)</label>
                                    <div className="relative">
                                        <Wallet
                                            className="absolute left-5 top-1/2 -translate-y-1/2 size-4 text-gray-500"/>
                                        <input
                                            type="text" required
                                            placeholder="Paste recipient UUID"
                                            value={transferData.toIban}
                                            onChange={(e) => setTransferData({...transferData, toIban: e.target.value})}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-white text-sm font-mono outline-none focus:border-indigo-500 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label
                                        className="text-[10px] uppercase tracking-widest text-gray-500 font-black ml-1">Amount</label>
                                    <div className="relative">
                                        <span
                                            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 font-bold">$</span>
                                        <input
                                            type="number" required min="0.01" step="0.01"
                                            value={transferData.amount}
                                            onChange={(e) => setTransferData({...transferData, amount: e.target.value})}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-5 py-4 text-white text-xl font-mono outline-none focus:border-indigo-500"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>

                                <button
                                    disabled={isLoading} type="submit"
                                    className="w-full bg-indigo-600 text-white hover:bg-indigo-500 disabled:bg-zinc-800 py-4.5 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-2 shadow-xl"
                                >
                                    {isLoading ? <Loader2 className="size-5 animate-spin"/> : <>Confirm Transfer <Send
                                        className="size-4"/></>}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* MODAL: NEW ACCOUNT */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}
                                    onClick={() => !isLoading && setIsModalOpen(false)}
                                    className="absolute inset-0 bg-black/80 backdrop-blur-md"/>
                        <motion.div initial={{opacity: 0, scale: 0.95, y: 20}} animate={{opacity: 1, scale: 1, y: 0}}
                                    exit={{opacity: 0, scale: 0.95, y: 20}}
                                    className="relative w-full max-w-md bg-[#0A0A0A] border border-white/10 p-8 rounded-[2.5rem] shadow-2xl">
                            <button onClick={() => setIsModalOpen(false)}
                                    className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors">
                                <X className="size-5"/></button>
                            <h2 className="text-2xl font-bold text-white mb-2">New Account</h2>
                            <p className="text-gray-400 text-sm mb-10">Choose your preferred account settings.</p>

                            <form onSubmit={handleCreateAccount} className="space-y-8">
                                <div className="space-y-2 relative" ref={selectRef}>
                                    <label
                                        className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black ml-1">Account
                                        Type</label>
                                    <div
                                        onClick={() => setIsSelectOpen(!isSelectOpen)}
                                        className={`w-full bg-white/[0.03] border ${isSelectOpen ? 'border-indigo-500 ring-2 ring-indigo-500/20' : 'border-white/10'} rounded-2xl px-6 py-4.5 text-white flex items-center justify-between cursor-pointer transition-all hover:bg-white/[0.06]`}
                                    >
                                        <span className="font-semibold text-sm">{accountTypeLabels[selectedType]}</span>
                                        <ChevronDown
                                            className={`size-4 text-gray-500 transition-transform duration-300 ${isSelectOpen ? 'rotate-180 text-indigo-400' : ''}`}/>
                                    </div>

                                    <AnimatePresence>
                                        {isSelectOpen && (
                                            <motion.div initial={{opacity: 0, y: 8}} animate={{opacity: 1, y: 0}}
                                                        exit={{opacity: 0, y: 8}}
                                                        className="absolute top-[calc(100%+8px)] left-0 w-full bg-[#121212] border border-white/10 rounded-[1.5rem] overflow-hidden z-[110] shadow-2xl shadow-black">
                                                <div className="max-h-[220px] overflow-y-auto no-scrollbar p-2">
                                                    {Object.entries(accountTypeLabels).map(([key, label], idx) => (
                                                        <div
                                                            key={`type-${key}-${idx}`}
                                                            onClick={() => {
                                                                setSelectedType(key as AccountResponse['accountType']);
                                                                setIsSelectOpen(false);
                                                            }}
                                                            className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm transition-all cursor-pointer mb-1 last:mb-0 ${selectedType === key ? 'bg-indigo-600/20 text-indigo-300' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div
                                                                    className={`size-1.5 rounded-full ${selectedType === key ? 'bg-indigo-400' : 'bg-transparent'}`}/>
                                                                <span
                                                                    className={selectedType === key ? 'font-bold' : 'font-medium'}>{label}</span>
                                                            </div>
                                                            {selectedType === key &&
                                                                <Check className="size-4 text-indigo-400"/>}
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <div className="space-y-3">
                                    <label
                                        className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black ml-1">Currency</label>
                                    <div className="flex gap-3">
                                        {['USD', 'EUR', 'GBP'].map((cur, idx) => (
                                            <button key={`cur-${cur}-${idx}`} type="button"
                                                    onClick={() => setSelectedCurrency(cur)}
                                                    className={`flex-1 py-3.5 rounded-2xl border text-xs font-black transition-all ${selectedCurrency === cur ? 'border-indigo-500 bg-indigo-500/10 text-white shadow-lg' : 'border-white/10 text-gray-500 hover:border-white/20'}`}>{cur}</button>
                                        ))}
                                    </div>
                                </div>

                                <button disabled={isLoading} type="submit"
                                        className="w-full bg-white text-black hover:bg-zinc-200 py-4.5 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-2 mt-4 active:scale-95 shadow-xl">
                                    {isLoading ? <Loader2 className="size-5 animate-spin"/> : <>Open
                                        Account <ChevronRight className="size-4 stroke-[3px]"/></>}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}