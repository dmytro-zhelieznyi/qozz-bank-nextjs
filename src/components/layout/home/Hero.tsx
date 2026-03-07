'use client'

import {ArrowRightIcon, PlayIcon, ZapIcon, CheckIcon, ShieldCheckIcon, WalletIcon, TrendingUpIcon} from 'lucide-react';

import {motion} from 'framer-motion';
import {GhostButton, PrimaryButton} from "@/components/ui/custom/Buttons";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {

    const trustedUserImages = [
        'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=50',
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop'
    ];

    const mainImageUrl = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop';

    const galleryStripImages = [
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=100',
        'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=100',
        'https://images.unsplash.com/photo-1616077168079-7e09a677fb2c?q=80&w=100',
    ];

    const trustedLogosText = [
        'SecurePay',
        'GlobalTrust',
        'FinFlow',
        'AssetGuard',
        'PrimeCapital'
    ];

    return (
        <>
            <section id="home" className="relative z-10">
                <div className="max-w-6xl mx-auto px-4 mb-4 flex items-center justify-center">
                    {/* Сетка: 1 колонка на мобилках (центрированная), 2 колонки на md+ */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center w-full">

                        {/* ТЕКСТОВЫЙ БЛОК: центрирование до md, после — по левому краю */}
                        <div className="flex flex-col items-center md:items-start text-center md:text-left">

                            <motion.a href="#!"
                                      className="inline-flex items-center gap-3 pl-3 pr-4 py-1.5 rounded-full bg-white/10 mb-6"
                                      initial={{y: 60, opacity: 0}}
                                      whileInView={{y: 0, opacity: 1}}
                                      viewport={{once: true}}
                                      transition={{type: "spring", stiffness: 250, damping: 70, mass: 1}}
                            >
                                <div className="flex -space-x-2">
                                    {trustedUserImages.map((src, i) => (
                                        <Image key={i} src={src} alt="user" className="size-6 rounded-full border border-black/50" width={40} height={40}/>
                                    ))}
                                </div>
                                <span className="text-xs text-gray-200/90">Trusted by 50k+ active users</span>
                            </motion.a>

                            <motion.h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 max-w-xl"
                                       initial={{y: 60, opacity: 0}}
                                       whileInView={{y: 0, opacity: 1}}
                                       viewport={{once: true}}
                                       transition={{type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1}}
                            >
                                The future of <br/>
                                <span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-300 to-indigo-400">
                        digital banking is here
                    </span>
                            </motion.h1>

                            <motion.p className="text-gray-300 max-w-lg mb-8"
                                      initial={{y: 60, opacity: 0}}
                                      whileInView={{y: 0, opacity: 1}}
                                      viewport={{once: true}}
                                      transition={{type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.2}}
                            >
                                Experience a smarter way to manage your wealth. QOZZBANK offers
                                secure assets, global transfers, and daily rewards.
                            </motion.p>

                            {/* КНОПКИ: центрированы на мобилках, прижаты к левому краю на md+ */}
                            <motion.div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-8 w-full md:w-auto"
                                        initial={{y: 60, opacity: 0}}
                                        whileInView={{y: 0, opacity: 1}}
                                        viewport={{once: true}}
                                        transition={{type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.3}}
                            >
                                <Link href="/dashboard/accounts" className="w-full sm:w-auto">
                                    <PrimaryButton className="w-full py-3 px-7">
                                        Open free account
                                        <ArrowRightIcon className="size-4"/>
                                    </PrimaryButton>
                                </Link>
                                <GhostButton className="w-full sm:w-auto justify-center py-3 px-5">
                                    <PlayIcon className="size-4"/>
                                    See how it works
                                </GhostButton>
                            </motion.div>
                        </div>

                        {/* ПРАВАЯ ЧАСТЬ (КАРТИНКА): скрыта на совсем маленьких экранах или просто идет следом */}
                        <motion.div className="mx-auto w-full max-w-lg hidden md:block"
                                    initial={{opacity: 0, x: 20}}
                                    whileInView={{opacity: 1, x: 0}}
                                    viewport={{once: true}}
                                    transition={{type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.5}}
                        >
                            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                                <div className="relative aspect-16/10 bg-gray-900">
                                    <Image src={mainImageUrl} alt="app-preview" className="w-full h-full object-cover" fill />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* LOGO MARQUEE */}
            <motion.section className="border-y border-white/6 bg-white/1 max-md:mt-10"
                            initial={{y: 60, opacity: 0}}
                            whileInView={{y: 0, opacity: 1}}
                            viewport={{once: true}}
                            transition={{type: "spring", stiffness: 250, damping: 70, mass: 1}}
            >
                <div className="max-w-6xl mx-auto px-6">
                    <div className="w-full overflow-hidden py-6">
                        <div className="flex gap-14 items-center justify-center animate-marquee whitespace-nowrap">
                            {trustedLogosText.concat(trustedLogosText).map((logo, i) => (
                                <span
                                    key={i}
                                    className="mx-6 text-sm md:text-base font-semibold text-gray-400 hover:text-gray-300 tracking-wide transition-colors"
                                >
                                    {logo}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.section>
        </>
    );
};