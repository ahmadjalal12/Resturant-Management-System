import React from 'react';

export default function Kitchen() {

    return (
        <>
            <div className="min-h-screen bg-[#0d1111] text-gray-300 p-6 font-sans">
                {/* Header Section */}
                <header className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                        <h1 className="text-2xl font-bold text-[#4ade80] flex items-center gap-2">
                            <span>🍴</span> KITCHENOS
                        </h1>
                        <div className="bg-[#1a1f1f] border border-gray-700 px-4 py-2 rounded-md text-sm">
                            Station: Grill & Fryer ▾
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-red-500 font-bold">PAUSE INCOMING</span>
                            <div className="w-10 h-5 bg-red-900 rounded-full relative">
                                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-2xl font-mono font-bold">19:42</div>
                            <div className="text-[10px] text-gray-500 uppercase tracking-widest">Service Time</div>
                        </div>
                    </div>
                </header>

                {/* Main Board */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* PENDING COLUMN */}
                    <section className="bg-[#151a1a] rounded-xl p-4 border border-gray-800">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-bold flex items-center gap-2">
                                <span className="w-2 h-2 bg-gray-500 rounded-full"></span> PENDING
                            </h2>
                            <span className="bg-[#232a2a] px-2 py-1 rounded text-xs">5</span>
                        </div>

                        {/* Pending Card Example */}
                        <div className="bg-[#1a2121] rounded-lg p-4 mb-4 border border-gray-800">
                            <div className="flex justify-between text-[10px] text-gray-500 mb-2">
                                <span>#ORD-4923</span>
                                <span className="bg-[#2a3333] px-2 py-1 rounded">00:45</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Table 4</h3>
                            <ul className="space-y-2 text-sm mb-6">
                                <li><span className="text-[#4ade80] font-bold">2</span> Steak Frites <br /><span className="text-[10px] text-gray-500 pl-4">Med-Rare, Sauce on side</span></li>
                                <li><span className="text-[#4ade80] font-bold">1</span> Caesar Salad</li>
                            </ul>
                            <button className="w-full py-3 bg-transparent border border-gray-700 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition">
                                Start Cooking
                            </button>
                        </div>
                    </section>

                    {/* COOKING COLUMN */}
                    <section className="bg-[#151a1a] rounded-xl p-4 border border-gray-800">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-bold text-[#4ade80] flex items-center gap-2">
                                <span className="w-2 h-2 bg-[#4ade80] rounded-full"></span> COOKING
                            </h2>
                            <span className="bg-[#1e2a24] text-[#4ade80] px-2 py-1 rounded text-xs">3</span>
                        </div>

                        {/* Overdue Cooking Card */}
                        <div className="bg-[#1a2121] rounded-lg p-4 mb-4 border-l-4 border-red-500 relative overflow-hidden">
                            <div className="flex justify-between mb-2">
                                <span className="text-[10px] text-red-500 font-bold uppercase">Overdue • #ORD-4918</span>
                                <span className="bg-red-500 text-white text-[10px] px-2 py-1 rounded font-bold">12:30</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Table 12</h3>
                            <ul className="space-y-2 text-sm mb-6">
                                <li><span className="text-[#4ade80] font-bold">1</span> Lobster Risotto</li>
                                <li><span className="text-[#4ade80] font-bold">2</span> Filet Mignon <br /><span className="text-[10px] text-gray-500 pl-4">Well Done (Butterfly)</span></li>
                            </ul>
                            <button className="w-full py-3 bg-[#10b981] text-black rounded-lg font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                                ✓ Mark Done
                            </button>
                        </div>
                    </section>

                    {/* READY COLUMN */}
                    <section className="bg-[#151a1a] rounded-xl p-4 border border-gray-800 opacity-60">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-bold flex items-center gap-2">
                                <span className="w-2 h-2 bg-gray-500 rounded-full"></span> READY
                            </h2>
                            <span className="bg-[#232a2a] px-2 py-1 rounded text-xs">8</span>
                        </div>
                        {/* Ready Card Example */}
                        <div className="bg-[#1a2121] rounded-lg p-4 mb-4 border border-gray-800">
                            <p className="text-center text-xs text-gray-500 py-10 italic">Completed orders appear here</p>
                        </div>
                    </section>
                </div>

                {/* Footer Status */}
                <footer className="fixed bottom-0 left-0 w-full bg-[#0d1111] p-4 flex justify-between text-[10px] text-gray-500 border-t border-gray-800">
                    <div className="flex gap-4">
                        <span>Server Status: <span className="text-[#4ade80]">Online</span></span>
                        <span>Avg Ticket Time: 14m 20s</span>
                    </div>
                    <div className="text-red-500 font-bold">● 1 order overdue (&gt;20m)</div>
                </footer>
            </div>
        </>
    );
};
