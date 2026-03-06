import { AppleIcon, PlayIcon, SmartphoneIcon, QrCodeIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AppCTA() {
    return (
        <section id="cta" className="py-20 2xl:pb-32 px-4">
            <div className="container mx-auto max-w-5xl">
                {/* Используем более темный, глубокий градиент для контраста */}
                <div className="rounded-[3rem] bg-linear-to-br from-indigo-950 via-slate-950 to-black border border-white/10 p-8 md:p-16 relative overflow-hidden">

                    {/* Декоративный элемент: имитация свечения экрана телефона */}
                    <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-indigo-500/20 blur-[120px] rounded-full" />

                    <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                        <div className="text-left">
                            <motion.div
                                className="flex items-center gap-2 text-indigo-400 mb-6 font-medium"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <SmartphoneIcon size={20} />
                                <span className="tracking-wide uppercase text-xs">Mobile First Experience</span>
                            </motion.div>

                            <motion.h2 className="text-3xl sm:text-5xl font-bold mb-6 leading-tight"
                                       initial={{ y: 30, opacity: 0 }}
                                       whileInView={{ y: 0, opacity: 1 }}
                                       viewport={{ once: true }}
                                       transition={{ duration: 0.6 }}
                            >
                                Your bank, <br />
                                <span className="text-indigo-400">in your pocket.</span>
                            </motion.h2>

                            <motion.p className="text-slate-400 mb-10 text-lg leading-relaxed max-w-md"
                                      initial={{ y: 30, opacity: 0 }}
                                      whileInView={{ y: 0, opacity: 1 }}
                                      viewport={{ once: true }}
                                      transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                Scan the QR code to download the QOZZBANK app. Manage investments, track spending, and send money globally with one tap.
                            </motion.p>

                            <motion.div
                                className="flex flex-col lg:flex-row gap-4 w-full lg:w-auto"
                                initial={{ y: 30, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                            >
                                <button className="flex justify-center lg:justify-start items-center gap-3 bg-white text-black px-6 py-3 rounded-2xl hover:bg-slate-200 transition-colors font-medium">
                                    <AppleIcon size={24} />
                                    <div className="text-left">
                                        <div className="text-[10px] leading-none opacity-70">Download on the</div>
                                        <div className="text-base leading-none font-bold">App Store</div>
                                    </div>
                                </button>

                                <button className="flex justify-center lg:justify-start items-center gap-3 bg-white/10 text-white border border-white/10 px-6 py-3 rounded-2xl hover:bg-white/20 transition-colors font-medium backdrop-blur-sm">
                                    <PlayIcon size={24} fill="white" />
                                    <div className="text-left">
                                        <div className="text-[10px] leading-none opacity-70">Get it on</div>
                                        <div className="text-base leading-none font-bold">Google Play</div>
                                    </div>
                                </button>
                            </motion.div>
                        </div>

                        {/* Правая часть: QR-код и визуальный фидбек */}
                        <motion.div
                            className="flex flex-col items-center justify-center bg-white/5 border border-white/10 rounded-[2rem] p-10 backdrop-blur-md"
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <div className="bg-white p-4 rounded-3xl mb-6 shadow-2xl shadow-indigo-500/20">
                                {/* Здесь может быть реальный SVG QR-кода */}
                                <QrCodeIcon size={120} className="text-black" strokeWidth={1.5} />
                            </div>
                            <div className="text-center">
                                <p className="text-white font-semibold mb-1">Scan to Download</p>
                                <p className="text-slate-400 text-sm">Compatible with iOS & Android</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};