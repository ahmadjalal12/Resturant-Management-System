import React from 'react';

// const StationDashboard = () => {
export default function StationDashboard() {

    return (
        <>
            <div className="flex h-screen bg-[#0a110a] text-gray-200 font-sans overflow-hidden">

                {/* --- SIDEBAR --- */}
                <aside className="w-64 bg-[#121a12] border-r border-gray-800 flex flex-col p-4">
                    <div className="flex items-center gap-2 mb-10">
                        <div className="bg-[#10b981] p-2 rounded-lg text-black">🍸</div>
                        <h1 className="text-lg font-bold">Bar Station</h1>
                    </div>

                    <div className="mb-8">
                        <div className="flex justify-between items-center text-[10px] text-gray-500 uppercase font-bold mb-4 tracking-widest">
                            Batch Queue <span className="bg-[#10b981] text-black px-2 py-0.5 rounded-full text-[8px]">Live</span>
                        </div>
                        {/* Queue Items */}
                        {[
                            { name: 'Mojito', sub: 'Traditional', count: 6, icon: '🍹' },
                            { name: 'Old Fashioned', sub: 'Rye Whiskey', count: 3, icon: '🥃' },
                            { name: 'Draft Lager', sub: 'Pint', count: 4, icon: '🍺' },
                        ].map((item, i) => (
                            <div key={i} className="bg-[#1a231a] p-3 rounded-xl mb-2 flex justify-between items-center border border-gray-800">
                                <div className="flex items-center gap-3">
                                    <span className="text-lg">{item.icon}</span>
                                    <div>
                                        <div className="text-xs font-bold">{item.name}</div>
                                        <div className="text-[10px] text-gray-500">{item.sub}</div>
                                    </div>
                                </div>
                                <span className="bg-[#10b981] text-black text-xs font-bold px-2 py-1 rounded-md">{item.count}</span>
                            </div>
                        ))}
                    </div>

                    {/* Shift Stats */}
                    <div className="mb-auto">
                        <div className="text-[10px] text-gray-500 uppercase font-bold mb-4 tracking-widest">Shift Stats</div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="bg-[#1a231a] p-4 rounded-xl text-center border border-gray-800">
                                <div className="text-xl font-bold text-[#10b981]">42</div>
                                <div className="text-[8px] text-gray-500">Completed</div>
                            </div>
                            <div className="bg-[#231a1a] p-4 rounded-xl text-center border border-red-900/30">
                                <div className="text-xl font-bold text-red-500">12m</div>
                                <div className="text-[8px] text-gray-500">Avg Time</div>
                            </div>
                        </div>
                    </div>

                    {/* User Profile */}
                    <div className="mt-6 flex items-center gap-3 pt-4 border-t border-gray-800">
                        <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                        <div className="text-[10px]">
                            <div className="font-bold">Alex M.</div>
                            <div className="text-gray-500">Lead Bartender</div>
                        </div>
                    </div>
                </aside>

                {/* --- MAIN CONTENT --- */}
                <main className="flex-1 flex flex-col overflow-y-auto">
                    {/* Top Header */}
                    <header className="p-6 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <h2 className="text-xl font-bold">Active Orders</h2>
                            <span className="bg-[#1e2a1e] text-[#10b981] text-[10px] px-3 py-1 rounded-full font-bold">12 Pending</span>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="bg-[#121a12] rounded-lg p-1 flex border border-gray-800">
                                <button className="bg-[#2a362a] px-4 py-1.5 rounded-md text-xs font-bold">Active</button>
                                <button className="px-4 py-1.5 text-xs text-gray-500">History</button>
                            </div>
                            <div className="text-right">
                                <div className="text-xl font-bold">19:42</div>
                                <div className="text-[10px] text-gray-500">Friday, Oct 24</div>
                            </div>
                        </div>
                    </header>

                    {/* Columns Grid */}
                    <div className="px-6 grid grid-cols-3 gap-6">

                        {/* New Orders */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold flex items-center gap-2 mb-4">
                                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span> New Orders <span className="text-gray-600 ml-auto">4</span>
                            </h3>
                            {/* Card */}
                            <div className="bg-[#151d15] rounded-2xl p-5 border-l-4 border-red-500 shadow-xl">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="text-lg font-bold">TBL 04</h4>
                                        <div className="text-[10px] text-gray-500">Waiter: Sarah J.</div>
                                    </div>
                                    <span className="bg-red-500/20 text-red-500 text-[10px] px-2 py-1 rounded font-bold">12:45</span>
                                </div>
                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-sm">
                                        <span>🍸 Martini (Dry)</span> <span className="font-bold">x1</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <div>
                                            <span>🥤 Coke Zero</span>
                                            <div className="text-[10px] text-green-500 ml-5">No Ice</div>
                                        </div>
                                        <span className="font-bold">x2</span>
                                    </div>
                                </div>
                                <button className="w-full py-3 bg-[#2a333d] hover:bg-[#34404e] rounded-xl text-xs font-bold uppercase tracking-wider transition">
                                    Start Preparing
                                </button>
                            </div>
                        </div>

                        {/* Preparing */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold flex items-center gap-2 mb-4">
                                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span> Preparing <span className="text-gray-600 ml-auto">3</span>
                            </h3>
                            {/* Preparing Card */}
                            <div className="bg-[#151d15] rounded-2xl p-5 border-l-4 border-yellow-500 shadow-xl">
                                {/* Card content similar to above... */}
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="text-lg font-bold">TBL 09</h4>
                                        <div className="text-[10px] text-gray-500">Waiter: Sarah J.</div>
                                    </div>
                                    <span className="bg-yellow-500/20 text-yellow-500 text-[10px] px-2 py-1 rounded font-bold">03:22</span>
                                </div>
                                <button className="w-full py-3 bg-[#10b981] text-black rounded-xl text-xs font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(16,185,129,0.2)] flex items-center justify-center gap-2">
                                    <span className="text-lg">✓</span> Mark as Ready
                                </button>
                            </div>
                        </div>

                        {/* Ready for Pickup */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold flex items-center gap-2 mb-4">
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span> Ready for Pickup
                            </h3>
                            <div className="bg-[#151d15] opacity-50 rounded-2xl p-5 border border-gray-800">
                                <h4 className="font-bold text-gray-500">TBL 02</h4>
                                <p className="text-xs text-gray-600">Iced Latte</p>
                            </div>
                        </div>
                    </div>

                    {/* Toast Notification */}
                    <div className="fixed bottom-6 right-6 bg-white text-black p-4 rounded-xl shadow-2xl flex items-center gap-4 animate-bounce-short">
                        <div className="bg-green-500 p-2 rounded-full text-white text-xs">✓</div>
                        <div>
                            <div className="text-xs font-bold">Order Ready!</div>
                            <div className="text-[10px] text-gray-500">Table 08 notified.</div>
                        </div>
                    </div>

                </main>
            </div>
        </>
    );
};
