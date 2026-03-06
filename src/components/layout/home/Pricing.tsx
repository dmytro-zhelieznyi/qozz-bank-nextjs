'use client'

import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import Title from "@/components/layout/home/Title";
import { plansData } from "@/assets/dummy-data";
import { GhostButton, PrimaryButton } from "@/components/ui/custom/Buttons";

export default function Pricing() {
    return (
        <section id="pricing" className="py-20 bg-white/3 border-t border-white/6">
            <div className="max-w-6xl mx-auto px-4">

                <Title
                    title="Account Tiers"
                    heading="Choose the plan that fits your lifestyle"
                    description="Transparent banking with no hidden fees. From essential daily tools to exclusive global wealth management."
                />

                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {plansData.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                type: "spring",
                                stiffness: 250,
                                damping: 70,
                                mass: 1,
                                delay: 0.1 + i * 0.1
                            }}
                            // Заменили сложный ref на нативный whileHover
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3 }
                            }}
                            className={`relative p-6 rounded-2xl border backdrop-blur transition-colors ${
                                plan.popular
                                    ? 'border-indigo-500/50 bg-indigo-900/30 ring-1 ring-indigo-500/20'
                                    : 'border-white/8 bg-indigo-950/30 hover:border-white/20'
                            }`}
                        >
                            {plan.popular && (
                                <p className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg shadow-indigo-500/20">
                                    Most popular
                                </p>
                            )}

                            <div className="mb-6">
                                <p className="text-indigo-300 font-medium mb-1">{plan.name}</p>
                                <div className="flex items-end gap-1">
                                    <span className="text-4xl font-extrabold">{plan.price}</span>
                                    <span className="text-sm text-gray-400 mb-1">
                                        / {plan.credits}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                                    {plan.desc}
                                </p>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feat, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-3 text-sm text-gray-300"
                                    >
                                        <div className="mt-0.5 bg-indigo-500/20 rounded-full p-0.5">
                                            <Check className="w-3.5 h-3.5 text-indigo-400" />
                                        </div>
                                        {feat}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto">
                                {plan.popular ? (
                                    <PrimaryButton className="w-full py-4 shadow-lg shadow-indigo-500/20">
                                        Open Gold Account
                                    </PrimaryButton>
                                ) : (
                                    <GhostButton className="w-full justify-center py-4 border-white/10">
                                        Choose {plan.name}
                                    </GhostButton>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};