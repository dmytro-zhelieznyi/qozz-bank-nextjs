export default function Loading() {
    return (
        <main className="min-h-screen bg-[#030303 pb-12 px-4">
            <div className="max-w-5xl mx-auto">
                {/* Заголовок */}
                <div className="flex justify-between items-end mb-8">
                    <div className="space-y-3">
                        <div className="h-10 w-64 bg-white/10 rounded-xl animate-pulse" />
                        <div className="h-4 w-80 bg-white/5 rounded-lg animate-pulse" />
                    </div>
                    <div className="h-10 w-32 bg-white/10 rounded-xl animate-pulse" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Скелетон профиля */}
                    <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center h-fit space-y-4">
                        <div className="size-20 rounded-full bg-white/10 animate-pulse" />
                        <div className="h-6 w-32 bg-white/10 rounded-lg animate-pulse" />
                        <div className="h-4 w-40 bg-white/5 rounded-lg animate-pulse" />
                    </div>

                    {/* Скелетон списка счетов */}
                    <div className="md:col-span-2 space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-5">
                                    <div className="size-12 rounded-xl bg-white/10 animate-pulse" />
                                    <div className="space-y-2">
                                        <div className="h-5 w-32 bg-white/10 rounded-lg animate-pulse" />
                                        <div className="h-3 w-48 bg-white/5 rounded-lg animate-pulse" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}