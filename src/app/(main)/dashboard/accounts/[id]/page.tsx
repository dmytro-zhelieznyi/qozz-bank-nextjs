import {accountService} from "@/api/account.service";
import {Landmark, ArrowLeft, Calendar, ShieldCheck, Wallet} from 'lucide-react';
import Link from 'next/link';

export default async function AccountPage({params}: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const iban = resolvedParams.id;
    const account = await accountService.getAccountByIban(iban);

    const formatAmount = (amount: number) => {
        return amount.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    };

    return (
        <div className="max-w-4xl mx-auto p-4 sm:p-6 pt-6 sm:pt-10 mb-20">
            {/* Кнопка назад с улучшенным тач-таргетом */}
            <Link
                href="/dashboard/accounts"
                className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-6 group py-2"
            >
                <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform"/>
                <span className="text-sm">Back to Accounts</span>
            </Link>

            <div className="flex flex-col gap-6">
                {/* Главная карточка баланса */}
                <div
                    className="w-full p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-2xl relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-8 sm:mb-12">
                            <Landmark className="size-8 sm:size-10 opacity-80"/>
                            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                                {account.accountType}
                            </span>
                        </div>

                        <p className="text-white/60 text-xs sm:text-sm mb-1 font-medium">Available Balance</p>
                        <h2 className="text-3xl sm:text-5xl font-mono font-bold mb-8 break-words">
                            {account.currency === 'USD' ? '$' : '€'}{formatAmount(account.availableBalance)}
                        </h2>

                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 sm:gap-0">
                            <div className="w-full sm:w-auto">
                                <p className="text-white/40 text-[9px] uppercase tracking-widest mb-1 font-black">Account IBAN</p>
                                <p className="font-semibold tracking-wide text-xs sm:text-base break-all bg-black/10 sm:bg-transparent p-2 sm:p-0 rounded-lg">
                                    {account.iban}
                                </p>
                            </div>
                            <div className="flex sm:block justify-between w-full sm:w-auto items-center">
                                <div>
                                    <p className="text-white/40 text-[9px] uppercase tracking-widest mb-1 font-black">Status</p>
                                    <p className="font-bold text-green-300 text-sm sm:text-base">{account.status}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Декоративный круг - уменьшен для мобилок */}
                    <div className="absolute -right-10 -bottom-10 size-48 sm:size-64 bg-white/10 rounded-full blur-3xl opacity-50"/>
                </div>

                {/* Нижняя часть: Сетка деталей */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-4">
                        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                            <h3 className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">Quick Details</h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex items-center gap-4">
                                    <div className="size-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                                        <Wallet className="size-5"/>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] text-gray-500 uppercase font-bold">Total Balance</p>
                                        <p className="text-base font-mono text-white truncate">{formatAmount(account.balance)}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="size-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 shrink-0">
                                        <Calendar className="size-5"/>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] text-gray-500 uppercase font-bold">Created At</p>
                                        <p className="text-base text-white truncate">{new Date(account.createdAt).toLocaleDateString()}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="size-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                                        <ShieldCheck className="size-5"/>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] text-gray-500 uppercase font-bold">Security Level</p>
                                        <p className="text-base text-white truncate">Verified</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <button className="w-full py-4 rounded-2xl bg-white text-black font-black text-sm hover:bg-gray-200 transition-all active:scale-[0.98]">
                            Transaction History
                        </button>
                        <button className="w-full py-4 rounded-2xl bg-white/5 text-white border border-white/10 font-bold text-sm hover:bg-white/10 transition-all">
                            Download Statement
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}