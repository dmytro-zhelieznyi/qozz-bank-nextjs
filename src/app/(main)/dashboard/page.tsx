import { Suspense } from 'react'
import { getMe } from '@/lib/get-me' // Импортируем наш новый хелпер
import DashboardContent from "./dashboard-content";

async function DynamicUserData() {
    const dbUser = await getMe()
    return <DashboardContent name={dbUser.firstName} onlyStats={true} />
}

export default function DashboardPage() {
    return (
        <div className="pb-12 px-4">
            <div className="max-w-6xl mx-auto">

                <div className="mb-12">
                    <p className="text-indigo-500 font-medium mb-2 uppercase tracking-widest text-xs">
                        System Overview
                    </p>
                    <h2 className="text-2xl font-bold text-white">Project Dashboard</h2>
                </div>

                <Suspense fallback={<StatsSkeleton />}>
                    <DynamicUserData />
                </Suspense>

                {/* Статическая карточка */}
                <div className="mt-8 p-8 rounded-3xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-white/10">
                    <div className="max-w-md">
                        <h2 className="text-2xl font-bold text-white mb-4">Ready to start something new?</h2>
                        <p className="text-gray-300 mb-6">
                            Your dashboard is currently in setup mode. Start by creating your first project or exploring the tools.
                        </p>
                        <button className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition">
                            Get Started
                        </button>
                    </div>
                </div>

            </div>
        </div>
    )
}

function StatsSkeleton() {
    return (
        <div className="animate-pulse space-y-12">
            <div className="h-12 w-1/2 bg-white/5 rounded-2xl" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-32 bg-white/5 rounded-2xl border border-white/5" />
                ))}
            </div>
        </div>
    )
}