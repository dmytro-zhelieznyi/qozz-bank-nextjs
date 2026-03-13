import {accountService} from "@/api/account.service";
import {
    Landmark, ArrowLeft, Calendar, Wallet, ArrowUpRight, ArrowDownLeft,
    History, ShieldCheck, Clock, Loader2, CheckCircle2, AlertCircle, XCircle
} from 'lucide-react';
import Link from 'next/link';
import {TransactionsResponse, TransactionStatus} from "@/interfaces/transaction";

const getStatusStyles = (status: string) => {
    switch (status.toUpperCase()) {
        case TransactionStatus.COMPLETED.toUpperCase():
            return 'text-green-500/70 border-green-500/20 bg-green-500/5';
        case TransactionStatus.PENDING.toUpperCase():
            return 'text-yellow-500/70 border-yellow-500/20 bg-yellow-500/5';
        case TransactionStatus.PROCESSING.toUpperCase():
            return 'text-blue-400/70 border-blue-400/20 bg-blue-400/5';
        case TransactionStatus.FAILED.toUpperCase():
            return 'text-red-500/70 border-red-500/20 bg-red-500/5';
        case TransactionStatus.CANCELLED.toUpperCase():
            return 'text-gray-500 border-white/10 bg-white/5';
        default:
            return null;
    }
};

const TransactionStatusIcon = ({status}: { status: string }) => {
    switch (status.toUpperCase()) {
        case TransactionStatus.PENDING.toUpperCase():
            return <Clock className="size-4 text-yellow-500/70"/>;
        case TransactionStatus.PROCESSING.toUpperCase():
            return <Loader2 className="size-4 text-blue-400 animate-spin"/>;
        case TransactionStatus.COMPLETED.toUpperCase():
            return <CheckCircle2 className="size-4 text-green-400"/>;
        case TransactionStatus.FAILED.toUpperCase():
            return <AlertCircle className="size-4 text-red-500"/>;
        case TransactionStatus.CANCELLED.toUpperCase():
            return <XCircle className="size-4 text-gray-500"/>;
        default:
            return null;
    }
};

export default async function AccountPage({params}: { params: Promise<{ id: string }> }) {
    const {id: iban} = await params;

    const accountData = await accountService.getAccountByIban(iban);
    const transactions: TransactionsResponse = await accountService.getTransactions(iban);
    const acc = accountData.account;

    const formatAmount = (amount: number) => {
        return amount.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    };

    return (
        <div className="max-w-5xl mx-auto p-4 sm:p-8 pt-6 sm:pt-12 mb-20">
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
                <Link
                    href="/dashboard/accounts"
                    className="group flex items-center gap-2 text-gray-500 hover:text-white transition-all"
                >
                    <div
                        className="size-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-indigo-600 group-hover:border-indigo-500 transition-all">
                        <ArrowLeft className="size-4 group-hover:-translate-x-0.5 transition-transform"/>
                    </div>
                    <span className="text-sm font-bold tracking-tight">Accounts Overview</span>
                </Link>

                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                    <div className="size-2 rounded-full bg-green-500 animate-pulse"/>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">System Secure</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Account Card */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="relative p-8 rounded-[3rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl overflow-hidden shadow-2xl transition-all hover:border-white/10 group">
                        <div className="absolute -top-20 -right-20 size-64 bg-indigo-600/20 rounded-full blur-[80px] group-hover:bg-indigo-600/30 transition-colors"/>
                        <div className="absolute -bottom-20 -left-20 size-64 bg-purple-600/10 rounded-full blur-[80px]"/>

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-16">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-gray-400 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-all duration-500">
                                    <Landmark className="size-6"/>
                                </div>
                                <span className="px-3 py-1 rounded-full bg-white/5 backdrop-blur-md text-[10px] font-black uppercase tracking-widest border border-white/5 text-gray-500">
                                    {acc.accountType}
                                </span>
                            </div>

                            <p className="text-gray-500 text-[10px] uppercase font-black tracking-[0.2em] mb-1">Total Available</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter mb-10">
                                <span className="text-2xl align-top mr-1 text-indigo-500">{acc.currency === 'USD' ? '$' : '€'}</span>
                                {formatAmount(acc.availableBalance)}
                            </h2>

                            <div className="space-y-4 pt-6 border-t border-white/5">
                                <div>
                                    <p className="text-gray-600 text-[9px] uppercase tracking-widest mb-1 font-black">IBAN Identification</p>
                                    <p className="font-mono text-xs sm:text-sm text-gray-400 tracking-wider break-all">{acc.iban}</p>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <div className="size-2 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.4)]"/>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{acc.status}</span>
                                    </div>
                                    <ShieldCheck className="size-4 text-gray-700 group-hover:text-indigo-500/50 transition-colors"/>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl hover:bg-white/[0.04] transition-all">
                            <Wallet className="size-5 text-indigo-500/70 mb-3"/>
                            <p className="text-[9px] text-gray-600 uppercase font-black mb-1">Balance</p>
                            <p className="text-sm text-white font-bold font-mono tracking-tight">{formatAmount(acc.balance)}</p>
                        </div>
                        <div className="p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl hover:bg-white/[0.04] transition-all">
                            <Calendar className="size-5 text-emerald-500/70 mb-3"/>
                            <p className="text-[9px] text-gray-600 uppercase font-black mb-1">Opened</p>
                            <p className="text-sm text-white font-bold">{new Date(acc.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                year: 'numeric'
                            })}</p>
                        </div>
                    </div>
                </div>

                {/* Right: Transactions */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                                <History className="size-4 text-indigo-400"/>
                            </div>
                            <h3 className="text-white font-black text-xl tracking-tight">Recent Activity</h3>
                        </div>
                        <span className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] bg-white/5 px-3 py-1 rounded-full border border-white/5">
                            {transactions.transactions.length} Records
                        </span>
                    </div>

                    <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] backdrop-blur-3xl overflow-hidden">
                        {transactions.transactions.length > 0 ? (
                            <div className="divide-y divide-white/[0.03]">
                                {transactions.transactions.map((tx) => (
                                    <div key={tx.id} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-all group">
                                        <div className="flex items-center gap-5">
                                            <div className={`size-12 rounded-2xl flex items-center justify-center border transition-all duration-500 ${
                                                tx.amount < 0
                                                    ? 'bg-red-500/10 border-red-500/20 text-red-100'
                                                    : 'bg-green-500/5 border-green-500/5 text-green-500/50 group-hover:border-green-500/20 group-hover:text-green-500'
                                            }`}>
                                                {tx.amount < 0 ? <ArrowUpRight className="size-5"/> : <ArrowDownLeft className="size-5"/>}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <p className="text-white font-bold text-sm tracking-tight group-hover:text-indigo-400 transition-colors">
                                                        {tx.description || (tx.amount < 0 ? 'Outgoing Transfer' : 'Incoming Credit')}
                                                    </p>
                                                    <div className="opacity-60">
                                                        <TransactionStatusIcon status={tx.status}/>
                                                    </div>
                                                </div>
                                                <p className="text-[10px] text-gray-500 font-medium mt-1">
                                                    {new Date(tx.createdAt).toLocaleDateString('en-US', {
                                                        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`text-base font-mono font-black tracking-tighter ${
                                                tx.amount < 0 ? 'text-white' : 'text-green-400'
                                            }`}>
                                                {tx.amount > 0 ? '+' : ''}{formatAmount(tx.amount)}
                                            </p>
                                            <div className="flex items-center justify-end gap-1.5 mt-1">
                                                 <span className={`text-[8px] font-black uppercase tracking-tighter px-2 py-0.5 rounded-md border transition-colors ${getStatusStyles(tx.status)}`}>
                                                     {tx.status}
                                                 </span>
                                                <p className="text-[9px] text-gray-700 font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                                                    REF: {tx.operationId.slice(0, 8)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-24 text-center">
                                <div className="size-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/5">
                                    <History className="size-8 text-zinc-800"/>
                                </div>
                                <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">No operations found</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}