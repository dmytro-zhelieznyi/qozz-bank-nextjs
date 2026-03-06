'use client'
import { motion } from 'framer-motion'
import { Zap, Star, Clock } from 'lucide-react'

export default function DashboardContent({ name, onlyStats }: { name: string, onlyStats?: boolean }) {
    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    }

    return (
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.1 }}>
            {/* Приветствие */}
            <motion.div variants={item} className="mb-12">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">
                    Welcome back, <span className="text-indigo-500">{name}</span>! 👋
                </h1>
            </motion.div>

            {/* Сетка виджетов */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Active Projects', value: '12', icon: Zap, color: 'text-yellow-500' },
                    { label: 'Total Points', value: '1,240', icon: Star, color: 'text-purple-500' },
                    { label: 'Time Tracked', value: '48h', icon: Clock, color: 'text-blue-500' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        variants={item}
                        className="p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm"
                    >
                        <stat.icon className={`size-6 ${stat.color} mb-4`} />
                        <h3 className="text-gray-400 text-sm mb-1">{stat.label}</h3>
                        <p className="text-3xl font-bold text-white">{stat.value}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    )
}