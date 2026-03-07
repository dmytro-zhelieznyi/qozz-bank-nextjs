'use client'

import { MenuIcon, XIcon, LogOut, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PrimaryButton } from "@/components/ui/custom/Buttons";
import Link from "next/link";
import Image from 'next/image';
import { useState } from "react";
import { User } from '@supabase/supabase-js';

export default function HeaderClient({ user }: { user: User | null }) {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = user
        ? [
            { name: 'Home', href: '/' },
            { name: 'Dashboard', href: '/dashboard' },
            { name: 'Accounts', href: '/dashboard/accounts' },
        ]
        : [
            { name: 'Home', href: '#home' },
            { name: 'Features', href: '#features' },
            { name: 'Pricing', href: '#pricing' },
            { name: 'CTA', href: '#cta' },
            { name: 'FAQ', href: '#faq' },
        ];

    return (
        <motion.nav className='sticky top-5 left-0 right-0 z-50 px-4'
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
        >
            <div className='max-w-6xl mx-auto flex items-center justify-between bg-black/50 backdrop-blur-md border border-white/4 rounded-2xl p-3 relative z-60'>
                {/* ЛОГОТИП */}
                <Link href="/" className="block h-8 w-fit">
                    <Image src="/logo.svg" alt="logo" width={180} height={40} className="h-8 w-auto" priority />
                </Link>

                {/* ДЕСКТОП НАВИГАЦИЯ */}
                <div className='hidden md:flex items-center gap-8 text-sm font-medium text-gray-300'>
                    {navLinks.map((link) => (
                        <Link href={link.href} key={link.name} className="hover:text-white transition">
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* ПРАВАЯ ЧАСТЬ: LOGIN ИЛИ USER INFO */}
                <div className='hidden md:flex items-center gap-3'>
                    {user ? (
                        <div className="flex items-center gap-3">
                            {/* Краткая инфо о юзере */}
                            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
                                <div className="size-6 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] text-white font-bold">
                                    {user.email?.[0].toUpperCase()}
                                </div>
                                <span className="text-xs text-gray-300 font-medium">
                                    {user.user_metadata?.full_name?.split(' ')[0] || user.email?.split('@')[0]}
                                </span>
                            </div>

                            {/* Кнопка выхода */}
                            <form action="/auth/signout" method="post">
                                <button type="submit" className="p-2 text-gray-400 hover:text-red-400 transition-colors">
                                    <LogOut className="size-5" />
                                </button>
                            </form>
                        </div>
                    ) : (
                        <Link href="/login">
                            <PrimaryButton className='max-sm:text-xs hidden sm:inline-block shadow-lg shadow-indigo-500/20'>
                                Get started
                            </PrimaryButton>
                        </Link>
                    )}
                </div>

                {/* МОБИЛЬНАЯ КНОПКА МЕНЮ */}
                <button onClick={() => setIsOpen(!isOpen)} className='md:hidden text-white outline-none'>
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} transition={{ duration: 0.2 }}>
                                <XIcon className='size-6' />
                            </motion.div>
                        ) : (
                            <motion.div key="menu" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }} transition={{ duration: 0.2 }}>
                                <MenuIcon className='size-6' />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </button>
            </div>

            {/* МОБИЛЬНОЕ МЕНЮ (OVERLAY) */}
            <div className={`flex flex-col items-center justify-center gap-8 text-xl font-medium fixed inset-0 bg-black/90 backdrop-blur-xl z-50 transition-all duration-500 ${isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"}`}>
                {navLinks.map((link) => (
                    <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white transition-all">
                        {link.name}
                    </Link>
                ))}

                <div className="h-[1px] w-24 bg-white/10" />

                {user ? (
                    <form action="/auth/signout" method="post">
                        <button type="submit" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-red-400 hover:text-red-300 transition">
                            <LogOut className="size-6" />
                            Sign Out
                        </button>
                    </form>
                ) : (
                    <Link href="/login" onClick={() => setIsOpen(false)}>
                        <PrimaryButton>Get Started</PrimaryButton>
                    </Link>
                )}
            </div>
        </motion.nav>
    );
}