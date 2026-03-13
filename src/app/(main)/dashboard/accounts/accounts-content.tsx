'use client'

import {useEffect, useRef, useState, useActionState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {useRouter} from 'next/navigation'
import Link from 'next/link'
import {
    ArrowRightLeft,
    ArrowUpRight,
    Ban,
    Check,
    ChevronDown,
    ChevronRight,
    Landmark,
    Loader2,
    Plus,
    Send,
    ShieldCheck,
    Snowflake,
    Wallet,
    X
} from 'lucide-react'
import {createAccountAction, createTransferAction} from "@/api/account.actions";

// Интерфейсы и энамы
import {AccountType, AccountStatus, AccountsResponse} from "@/interfaces/account";
import {UserResponse, UserStatus} from "@/interfaces/user";

const StatusIcon = ({status}: { status: AccountStatus | string }) => {
    console.log(status)

    switch (status) {
        case AccountStatus.ACTIVE.toUpperCase():
            return <div className="p-1 rounded-full bg-green-500/10">
                <ArrowUpRight className="size-3 text-green-400"/>
            </div>;
        case AccountStatus.FROZEN.toUpperCase():
            return <div className="p-1 rounded-full bg-blue-500/10">
                <Snowflake className="size-3 text-blue-400"/>
            </div>;
        case AccountStatus.INACTIVE.toUpperCase():
            return <div className="p-1 rounded-full bg-gray-500/10">
                <Ban className="size-3 text-gray-500"/>
            </div>;
        case AccountStatus.CLOSED.toUpperCase():
            return <div className="p-1 rounded-full bg-red-500/10">
                <ShieldCheck className="size-3 text-red-500"/>
            </div>;
        default:
            return <div className="size-2 rounded-full bg-zinc-600"/>;
    }
};

const getUserStatusColor = (status: UserStatus) => {
    switch (status) {
        case UserStatus.ACTIVE:
            return 'bg-green-500';
        case UserStatus.PENDING_VERIFICATION:
            return 'bg-yellow-500';
        default:
            return 'bg-red-500';
    }
};

export default function AccountsContent({user, accounts}: {
    user: UserResponse['user'],
    accounts: AccountsResponse['accounts'],
}) {
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isTransferOpen, setIsTransferOpen] = useState(false);
    const [isSelectOpen, setIsSelectOpen] = useState(false);
    const [selectedType, setSelectedType] = useState<AccountType>(AccountType.CHECKING);
    const [selectedCurrency, setSelectedCurrency] = useState('USD');
    const selectRef = useRef<HTMLDivElement>(null);

    // Закрытие по клику вне селектора
    useEffect(() => {
        const handleOutside = (e: MouseEvent) => {
            if (selectRef.current && !selectRef.current.contains(e.target as Node)) setIsSelectOpen(false);
        };
        document.addEventListener("mousedown", handleOutside);
        return () => document.removeEventListener("mousedown", handleOutside);
    }, []);

    // SERVER ACTION: Create Account (React 19 / Next 16)
    const [createState, createAction, createPending] = useActionState(async (prev: any, formData: FormData) => {
        const res = await createAccountAction({
            accountType: formData.get('accountType') as AccountType,
            currency: formData.get('currency') as string
        });
        if (res.success) {
            setIsModalOpen(false);
            router.refresh();
            return {error: null};
        }
        return {error: res.error};
    }, {error: null});

    // SERVER ACTION: Transfer
    const [transferState, transferAction, transferPending] = useActionState(async (prev: any, formData: FormData) => {
        const res = await createTransferAction({
            toIban: formData.get('toIban') as string,
            fromIban: formData.get('fromIban') as string,
            amount: Number(formData.get('amount')),
            description: formData.get('description') as string || 'Transfer'
        });
        if (res.success) {
            setIsTransferOpen(false);
            router.refresh();
            return {error: null};
        }
        return {error: res.error};
    }, {error: null});

    const formatAmount = (num: number) => num.toLocaleString('en-US', {minimumFractionDigits: 2});

    return (
        <div className=" max-w-5xl mx-auto p-4">
            <style jsx global>{`
                .custom-scroll::-webkit-scrollbar {
                    width: 4px;
                }

                .custom-scroll::-webkit-scrollbar-thumb {
                    background: #312e81;
                    border-radius: 10px;
                }
            `}</style>

            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tight">Bank Accounts</h1>
                    <p className="text-gray-500 text-sm mt-1">Total Assets:
                        ${formatAmount(accounts.reduce((s, a) => s + a.availableBalance, 0))}</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button
                        onClick={() => setIsTransferOpen(true)}
                        className="flex-1 md:flex-none md:px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                        <ArrowRightLeft className="size-4 shrink-0"/>
                        <span>Transfer</span>
                    </button>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex-1 md:flex-none md:px-6 py-3 rounded-2xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                        <Plus className="size-4 shrink-0"/>
                        <span>New Account</span>
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                {/* Profile Section */}
                <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}}
                            className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl flex flex-col items-center">
                    <div className="relative mb-6">
                        <div
                            className="size-20 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center text-2xl font-black text-white">
                            {user.firstName[0]}
                        </div>
                        <div
                            className={`absolute -bottom-1 -right-1 size-5 rounded-full border-4 border-[#030303] ${getUserStatusColor(user.status)}`}/>
                    </div>
                    <h2 className="text-lg font-bold text-white">{user.firstName} {user.lastName}</h2>
                    <span
                        className="text-[10px] uppercase font-black tracking-widest text-gray-500 mt-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">{user.status}</span>
                </motion.div>

                {/* Accounts Section */}
                <div className="md:col-span-2 space-y-4">
                    {accounts.map((acc, i) => (
                        <Link key={acc.iban} href={`/dashboard/accounts/${acc.iban}`}>
                            <motion.div initial={{opacity: 0, x: 20}} animate={{opacity: 1, x: 0}}
                                        transition={{delay: i * 0.05}}
                                        className="group p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <div
                                        className="size-14 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-all duration-500">
                                        <Landmark className="size-7"/>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-lg">{acc.accountType}</h3>
                                        <p className="text-xs text-gray-500 font-mono tracking-tighter uppercase">{acc.currency} •
                                            •••• {acc.iban.slice(-4)}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xl font-mono font-bold text-white tracking-tight">${formatAmount(acc.balance)}</p>
                                    <div
                                        className="flex items-center justify-end gap-1.5 mt-1 text-[10px] font-black uppercase text-gray-500">
                                        <StatusIcon status={acc.status}/> {acc.status}
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* MODAL: CREATE ACCOUNT */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-120 flex items-center justify-center p-4">
                        <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}
                                    onClick={() => !createPending && setIsModalOpen(false)}
                                    className="absolute inset-0 bg-black/90 backdrop-blur-xl"/>
                        <motion.div initial={{opacity: 0, y: 40, scale: 0.95}} animate={{opacity: 1, y: 0, scale: 1}}
                                    exit={{opacity: 0, y: 40, scale: 0.95}}
                                    className="relative w-full max-w-md bg-[#0A0A0A] border border-white/10 rounded-[3rem] p-10 overflow-visible shadow-2xl">
                            <button type="button" onClick={() => setIsModalOpen(false)}
                                    className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors">
                                <X className="size-6"/></button>
                            <h2 className="text-3xl font-black text-white mb-2">New Account</h2>
                            <p className="text-gray-500 text-sm mb-10 font-medium">Configure your banking
                                preferences.</p>

                            <form action={createAction} className="space-y-8">
                                <input type="hidden" name="accountType" value={selectedType}/>
                                <input type="hidden" name="currency" value={selectedCurrency}/>

                                <div className="space-y-3 relative" ref={selectRef}>
                                    <label
                                        className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-500 ml-1">Type</label>
                                    <button type="button" onClick={() => setIsSelectOpen(!isSelectOpen)}
                                            className={`w-full flex items-center justify-between bg-white/[0.03] border ${isSelectOpen ? 'border-indigo-500' : 'border-white/10'} rounded-2xl px-6 py-4.5 text-white transition-all`}>
                                        <span className="font-bold text-sm">{selectedType}</span>
                                        <ChevronDown
                                            className={`size-5 transition-transform ${isSelectOpen ? 'rotate-180' : ''}`}/>
                                    </button>

                                    <AnimatePresence>
                                        {isSelectOpen && (
                                            <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}}
                                                        exit={{opacity: 0, y: 10}}
                                                        className="absolute top-full left-0 w-full mt-2 bg-[#121212] border border-white/10 rounded-2xl shadow-3xl z-[150] overflow-hidden">
                                                <div className=" overflow-y-auto custom-scroll p-2">
                                                    {Object.values(AccountType).map(type => (
                                                        <button key={type} type="button" onClick={() => {
                                                            setSelectedType(type);
                                                            setIsSelectOpen(false);
                                                        }}
                                                                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm mb-1 last:mb-0 transition-colors ${selectedType === type ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-white/5'}`}>
                                                            <span className="font-bold">{type}</span>
                                                            {selectedType === type && <Check className="size-4"/>}
                                                        </button>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <div className="space-y-3">
                                    <label
                                        className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-500 ml-1">Currency</label>
                                    <div
                                        className="grid grid-cols-3 gap-2 p-1.5 bg-white/[0.03] rounded-2xl border border-white/5">
                                        {['USD', 'EUR', 'GBP'].map(cur => (
                                            <button key={cur} type="button" onClick={() => setSelectedCurrency(cur)}
                                                    className={`relative py-3 rounded-xl text-xs font-black transition-all ${selectedCurrency === cur ? 'text-black' : 'text-gray-500 hover:text-white'}`}>
                                                <span className="relative z-10">{cur}</span>
                                                {selectedCurrency === cur &&
                                                    <motion.div layoutId="pill"
                                                                className="absolute inset-0 bg-white rounded-xl"
                                                                transition={{
                                                                    type: "spring",
                                                                    bounce: 0.2,
                                                                    duration: 0.7
                                                                }}/>}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {createState?.error &&
                                    <p className="text-red-500 text-center text-xs font-bold">{createState.error}</p>}
                                <motion.button whileTap={{scale: 0.98}} disabled={createPending}
                                               className="w-full bg-white text-black py-5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-white/5">
                                    {createPending ? <Loader2 className="size-5 animate-spin"/> : 'Create Account'}
                                </motion.button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* MODAL: TRANSFER */}
            <AnimatePresence>
                {isTransferOpen && (
                    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
                        <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}
                                    onClick={() => !transferPending && setIsTransferOpen(false)}
                                    className="absolute inset-0 bg-black/90 backdrop-blur-xl"/>
                        <motion.div initial={{opacity: 0, y: 40}} animate={{opacity: 1, y: 0}}
                                    exit={{opacity: 0, y: 40}}
                                    className="relative w-full max-w-[440px] bg-[#0A0A0A] border border-white/10 rounded-[3rem] p-10">
                            <h2 className="text-3xl font-black text-white mb-8">Transfer Funds</h2>
                            <form action={transferAction} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-gray-500 ml-1">From
                                        Account</label>
                                    <select name="fromIban" required
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm appearance-none outline-none focus:border-indigo-500">
                                        {accounts.map(a => <option key={a.iban} value={a.iban}
                                                                   className="bg-zinc-900">{a.accountType} (•• {a.iban.slice(-4)})</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Recipient
                                        IBAN</label>
                                    <div className="relative">
                                        <Wallet
                                            className="absolute left-5 top-1/2 -translate-y-1/2 size-4 text-gray-500"/>
                                        <input name="toIban" required placeholder="Enter IBAN"
                                               className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-white text-sm font-mono focus:border-indigo-500 outline-none"/>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label
                                        className="text-[10px] uppercase font-black text-gray-500 ml-1">Amount</label>
                                    <input name="amount" type="number" required min="0.01" step="0.01"
                                           placeholder="0.00"
                                           className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-2xl font-mono focus:border-indigo-500 outline-none"/>
                                </div>
                                {transferState?.error &&
                                    <p className="text-red-500 text-xs font-bold">{transferState.error}</p>}
                                <button disabled={transferPending}
                                        className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-sm flex items-center justify-center gap-2">
                                    {transferPending ? <Loader2 className="size-5 animate-spin"/> : <>Send Funds <Send
                                        className="size-4"/></>}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}