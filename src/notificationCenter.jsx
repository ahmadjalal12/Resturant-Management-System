import React, { useState } from 'react';

export default function NotificationCenter() {
    const [activeTab, setActiveTab] = useState('Dashboard');

    return (
        <>
            <div className="flex h-screen bg-[#080c08] text-gray-400 font-sans overflow-hidden">

                {/* --- LEFT SIDEBAR --- */}
                <aside className="w-64 bg-[#0d140d] border-r border-gray-800 flex flex-col p-6 shadow-2xl">
                    <div className="flex items-center gap-3 mb-10 text-[#10b981] font-black text-2xl tracking-tighter">
                        <div className="bg-[#10b981] p-1.5 rounded-lg text-black shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                            🍴
                        </div>
                        <span>RestoOS</span>
                    </div>

                    <nav className="flex-1 space-y-2">
                        {[
                            { name: 'Dashboard', icon: '📊' },
                            { name: 'Tables', icon: '🪑' },
                            { name: 'Orders', icon: '📝' },
                            { name: 'Notifications', icon: '🔔', badge: 8 },
                            { name: 'History & Logs', icon: '📜' },
                            { name: 'Settings', icon: '⚙️' }
                        ].map((item) => (
                            <button
                                key={item.name}
                                onClick={() => setActiveTab(item.name)}
                                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200
                ${activeTab === item.name
                                        ? 'bg-[#1a2e1a] text-[#10b981] border border-[#10b981]/20 shadow-lg'
                                        : 'hover:bg-[#121c12] hover:text-white border border-transparent'}`}
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-lg opacity-80">{item.icon}</span>
                                    {item.name}
                                </div>
                                {item.badge && (
                                    <span className="bg-[#10b981] text-black text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold animate-pulse">
                                        {item.badge}
                                    </span>
                                )}
                            </button>
                        ))}
                    </nav>

                    {/* User Profile Hook */}
                    <div className="mt-auto p-4 bg-[#121c12] rounded-2xl border border-gray-800 flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-tr from-green-500 to-emerald-800 rounded-full border-2 border-gray-700 shadow-inner"></div>
                        <div className="flex-1 overflow-hidden">
                            <div className="text-xs font-bold text-white truncate">Alex Johnson</div>
                            <div className="text-[10px] text-gray-500">Floor Manager</div>
                        </div>
                        <button className="text-gray-600 hover:text-red-400 transition-colors">🚪</button>
                    </div>
                </aside>

                {/* --- MAIN CONTENT AREA --- */}
                <main className="flex-1 flex flex-col overflow-y-auto relative">

                    {/* Top Floating Header */}
                    <header className="sticky top-0 z-30 bg-[#080c08]/80 backdrop-blur-md border-b border-gray-800 px-8 py-4 flex justify-between items-center">
                        <div>
                            <h2 className="text-xl font-bold text-white">{activeTab}</h2>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">Monday, March 31 • 11:00 AM</p>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="hidden md:flex gap-4 text-[10px] font-bold">
                                <span className="flex items-center gap-2 text-green-500">🟢 SERVER ONLINE</span>
                                <span className="flex items-center gap-2 text-gray-500 italic font-normal">Syncing...</span>
                            </div>
                            <div className="w-10 h-10 bg-[#121c12] rounded-xl flex items-center justify-center border border-gray-800 cursor-pointer hover:bg-gray-800 transition">
                                🔍
                            </div>
                        </div>
                    </header>

                    {/* Content Placeholder */}
                    <div className="p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {/* Quick Stats */}
                            {[
                                { label: 'Active Tables', val: '12/16', color: 'green' },
                                { label: 'Pending Orders', val: '05', color: 'orange' },
                                { label: 'Avg. Cook Time', val: '14m', color: 'blue' },
                                { label: 'Today\'s Revenue', val: '$2,450', color: 'green' }
                            ].map((stat, i) => (
                                <div key={i} className="bg-[#0d140d] border border-gray-800 p-5 rounded-2xl shadow-sm hover:border-gray-700 transition">
                                    <div className="text-[10px] text-gray-500 uppercase font-bold mb-1">{stat.label}</div>
                                    <div className={`text-2xl font-bold text-white`}>{stat.val}</div>
                                </div>
                            ))}
                        </div>

                        {/* Dashboard Notice */}
                        <div className="bg-gradient-to-r from-[#1a2e1a] to-transparent p-6 rounded-3xl border border-[#10b981]/10 flex justify-between items-center">
                            <div>
                                <h3 className="text-white font-bold text-lg">Morning Shift is Live</h3>
                                <p className="text-sm text-gray-400">Everything is running smoothly. 3 kitchen alerts need attention.</p>
                            </div>
                            <button className="bg-[#10b981] text-black px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-green-500/20">
                                View Kitchen
                            </button>
                        </div>
                    </div>

                    {/* System Logs (Footer) */}
                    <footer className="mt-auto p-4 border-t border-gray-800 flex justify-between items-center text-[10px] text-gray-600">
                        <div className="flex gap-4 italic">
                            <span>DB v4.2.1-stable</span>
                            <span>Last sync: 2m ago</span>
                        </div>
                        <div className="flex gap-2 items-center">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> System Healthy
                        </div>
                    </footer>

                </main>
            </div>
        </>
    );
};

// export default RestoOS_Dashboard;