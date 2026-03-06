'use client'

import { useState } from 'react';
import { motion, stagger, Variants } from 'motion/react';
import { Mail, Lock, ShieldCheck, Chromium, Loader2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from 'next/navigation';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            delayChildren: stagger(0.1, { startDelay: 0.2 })
        }
    }
};

const itemScaleVariants: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.8,
        y: 10
    },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            type: 'spring',
            stiffness: 200,
            damping: 15
        }
    }
};

const itemLeftVariants: Variants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { type: 'spring', stiffness: 120 }
    }
};

const itemRightVariants: Variants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { type: 'spring', stiffness: 120 }
    }
};

export default function LoginPage() {
    // --- ИНИЦИАЛИЗАЦИЯ SUPABASE ---
    const supabase = createClient();
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGoogleLogin = async () => {
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
    };

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            router.push('/dashboard');
            router.refresh();
        }
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-gray-950 text-white">
            {/*Background*/}
            <div className="absolute inset-0 z-0 opacity-15 pointer-events-none"
                 style={{ backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`, backgroundSize: '40px 40px' }}
            />

            <div className="w-full max-w-[440px] relative z-10">
                {/*Logo*/}
                <motion.div
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                    className="flex justify-center mb-12"
                >
                    <Link href="/">
                        <Image src="/logo.svg" alt="logo" width={122} height={40} className="h-10 w-auto" priority />
                    </Link>
                </motion.div>

                {/*Card*/}
                <motion.div
                    initial={{ opacity: 0, scale: 0.7, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    className={cn(
                        "glass-panel rounded-3xl shadow-indigo-500/50"
                    )}
                >
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="bg-gray-950/40 rounded-[2.4rem] p-8 md:p-10 backdrop-blur-3xl"
                    >

                        <motion.div variants={itemScaleVariants} className="mb-10 text-center">
                            <h1 className="text-3xl font-extrabold text-white tracking-tight mb-3">
                                Authorization
                            </h1>
                            <div className="flex items-center justify-center gap-2 text-indigo-400/80 text-sm">
                                <ShieldCheck size={14} className="animate-pulse" />
                                <span className="font-medium tracking-wide">QOZZ-Shield Active</span>
                            </div>
                        </motion.div>

                        <motion.div variants={itemScaleVariants} className="space-y-4">
                            <button
                                onClick={handleGoogleLogin}
                                className="w-full relative group/btn overflow-hidden rounded-2xl p-[1px] transition-all active:scale-[0.97] cursor-pointer">
                                <div
                                    className="absolute inset-0 bg-conic-to-r from-indigo-500 via-purple-500 to-indigo-500 animate-[spin_4s_linear_infinite] opacity-60" />

                                <div
                                    className="relative bg-black/25 rounded-2xl py-4 flex items-center justify-center gap-3 group-hover/btn:bg-black/50 group-hover/btn:shadow-xl group-hover/btn:shadow-indigo-500 transition-colors">
                                    <Chromium className="size-5 text-white" />
                                    <span className="text-white font-bold tracking-wide">Continue with Google</span>
                                </div>
                            </button>
                        </motion.div>

                        <motion.div variants={itemScaleVariants} className="flex items-center gap-4 my-10">
                            <div className="h-[1px] flex-1 bg-white/10" />
                            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">or legacy access</span>
                            <div className="h-[1px] flex-1 bg-white/10" />
                        </motion.div>

                        <form className="space-y-4" onSubmit={handleEmailLogin}>
                            <motion.div variants={itemScaleVariants} className="relative group/input">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-gray-600 group-focus-within/input:text-indigo-400 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Corporate Email"
                                    className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3.5 px-11 text-sm text-white focus:outline-none focus:border-indigo-500/40 focus:ring-1 focus:ring-indigo-500/20 transition-all placeholder:text-gray-700"
                                />
                            </motion.div>

                            <motion.div variants={itemScaleVariants} className="relative group/input">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-gray-600 group-focus-within/input:text-indigo-400 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Access Key"
                                    className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3.5 px-11 text-sm text-white focus:outline-none focus:border-indigo-500/40 focus:ring-1 focus:ring-indigo-500/20 transition-all placeholder:text-gray-700"
                                />
                            </motion.div>

                            {error && (
                                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-[10px] text-center uppercase tracking-wider font-bold">
                                    {error}
                                </motion.p>
                            )}

                            <motion.button
                                variants={itemScaleVariants}
                                type="submit"
                                disabled={loading}
                                whileHover={!loading ? { x: 5 } : {}}
                                className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="animate-spin size-4" /> : "Authorize Access"}
                            </motion.button>
                        </form>
                    </motion.div>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="text-center mt-10 text-gray-600 text-[11px] uppercase tracking-[0.2em] font-medium"
                >
                    Secured by <span className="text-gray-400">Quantum-RSA Encryption</span>
                </motion.p>
            </div>
        </section>
    );
}