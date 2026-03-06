'use client'

import { motion } from 'framer-motion';
import { featuresData } from "@/assets/dummy-data";
import Title from "@/components/layout/home/Title";

export default function Features() {
    return (
        <section id="features" className="py-20 2xl:py-32">
            <div className="max-w-6xl mx-auto px-4">

                <Title
                    title="Our Ecosystem"
                    heading="Financial tools built for the modern era"
                    description="From high-yield savings to global asset management, QOZZBANK provides everything you need to control, grow, and secure your capital."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {featuresData.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            // Основная анимация появления
                            transition={{
                                type: "spring",
                                stiffness: 250,
                                damping: 70,
                                mass: 1,
                                delay: 0.1 + i * 0.1
                            }}

                            // Ховер-эффект
                            whileHover={{
                                y: -4,
                                borderColor: "rgba(255, 255, 255, 0.15)",
                                transition: { duration: 0.3, delay: 0 }
                            }}

                            className="rounded-2xl p-6 bg-white/3 border border-white/6 cursor-default"
                        >
                            <div className="w-12 h-12 rounded-lg bg-indigo-900/20 flex items-center justify-center mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};