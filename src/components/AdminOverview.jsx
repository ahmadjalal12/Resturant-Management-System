import React from 'react';

export default function POSDashboard() {

    return (
        <>
            <div className="flex h-screen bg-[#081208] text-gray-300 font-sans overflow-hidden">

                {/* --- LEFT SECTION: TABLES GRID --- */}
                <main className="flex-1 p-6 overflow-y-auto">
                    {/* Header with Search & Info */}
                    <header className="flex justify-between items-center mb-6">
                        <p><span className='font-bold'> Pos Command </span></p>
                        <div className="flex items-center gap-4 bg-[#121c12] px-4 py-2 rounded-lg border border-gray-800 w-1/3">
                            <span className="text-gray-500">🔍</span>
                            <input
                                type="text"
                                placeholder="Search order #, table, or item..."
                                className="bg-transparent border-none outline-none text-sm w-full"
                            />
                        </div>
                        <div className="flex gap-8 text-[10px] uppercase font-bold tracking-widest">
                            <div>Occupancy <span className="text-white ml-1">75%</span></div>
                            <div>Avg Wait <span className="text-white ml-1 text-orange-400">24m</span></div>
                        </div>
                    </header>

                    {/* Filter Tabs */}
                    <div className="flex gap-2 mb-8">
                        <button className="bg-[#10b981] text-black px-4 py-2 rounded-lg text-xs font-bold">All Tables (12)</button>
                        <button className="bg-[#121c12] px-4 py-2 rounded-lg text-xs font-bold border border-gray-800">Occupied (8)</button>
                        <button className="bg-[#121c12] px-4 py-2 rounded-lg text-xs font-bold border border-gray-800">Ready for Bill (3)</button>
                        <button className="bg-[#121c12] px-4 py-2 rounded-lg text-xs font-bold border border-gray-800">Reserved</button>
                    </div>

                    {/* Table Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                        {/* Active Table Card (Table 04) */}
                        <div className="bg-[#0f1a0f] border-2 border-[#10b981] rounded-2xl p-4 relative overflow-hidden">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold">Table 04</h3>
                                    <p className="text-[10px] text-gray-500">👥 4 Pax • Waiter: Sarah</p>
                                </div>
                                <div className="bg-[#10b981]/20 text-[#10b981] px-2 py-1 rounded text-[10px] font-bold">46:28 ✓</div>
                            </div>

                            <div className="space-y-2 mb-4">
                                <div className="bg-[#1a261a] p-2 rounded-lg flex justify-between items-center text-xs">
                                    <span className="flex items-center gap-2">🍔 Food</span>
                                    <span className="text-orange-400 font-bold uppercase text-[9px]">Cooking</span>
                                </div>
                                <div className="bg-[#1a261a] p-2 rounded-lg flex justify-between items-center text-xs">
                                    <span className="flex items-center gap-2">🍸 Drinks</span>
                                    <span className="text-[#10b981] font-bold uppercase text-[9px]">Ready</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-2 border-t border-gray-800">
                                <span className="text-[10px] text-gray-500 underline">Order #8839</span>
                                <span className="text-lg font-bold">$142.50</span>
                            </div>
                        </div>

                        {/* Table 08 (Bill Requested) */}
                        <div className="bg-[#121c12] border border-gray-800 rounded-2xl p-4">
                            <div className="flex justify-between mb-4">
                                <h3 className="text-xl font-bold text-gray-400">Table 08</h3>
                                <span className="bg-[#10b981] text-black px-2 py-1 rounded text-[10px] font-bold uppercase italic">Bill Requested</span>
                            </div>
                            <div className="space-y-2 opacity-50 mb-4">
                                <div className="flex justify-between text-xs"><span>🍔 Food</span><span className="text-green-500">DELIVERED</span></div>
                                <div className="flex justify-between text-xs"><span>🍸 Drinks</span><span className="text-green-500">DELIVERED</span></div>
                            </div>
                            <div className="flex justify-between items-center text-green-500 font-bold">
                                <span className="text-[10px] underline">Order #8835</span>
                                <span className="text-lg">$210.80</span>
                            </div>
                        </div>

                        {/* Empty Table Example */}
                        <div className="bg-[#121c12] border border-gray-800 rounded-2xl p-4 flex flex-col justify-center items-center opacity-40">
                            <h3 className="text-xl font-bold mb-2">Table 01</h3>
                            <p className="text-xs">No active orders</p>
                        </div>

                    </div>

                    {/* Legend Footer */}
                    <div className="flex gap-4 mt-10 text-[9px] font-bold text-gray-500">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Ready/Served</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 bg-orange-400 rounded-full"></span> Prep/Cooking</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 bg-red-500 rounded-full"></span> Late</span>
                    </div>
                </main>

                {/* --- RIGHT SECTION: BILL DETAIL PANEL --- */}
                <aside className="w-[400px] bg-[#0c160c] border-l border-gray-800 p-6 flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-2xl font-bold">Table 04</h2>
                                <span className="bg-[#10b981]/20 text-[#10b981] text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">Active</span>
                            </div>
                            <p className="text-[10px] text-gray-500">Ticket #8839 • Opened 18:55</p>
                        </div>
                        <button className="text-gray-500 text-xl">⋮</button>
                    </div>

                    {/* Order Items List */}
                    <div className="flex-1 overflow-y-auto space-y-6">
                        <section>
                            <h4 className="text-[10px] font-bold text-gray-500 uppercase mb-3 tracking-widest">Main Course</h4>
                            <div className="flex justify-between text-sm mb-4">
                                <div>
                                    <span className="text-gray-500 mr-2">2</span> Wagyu Truffle Burger
                                    <div className="text-[10px] text-gray-600">Medium rare, No onions</div>
                                </div>
                                <span className="font-bold">$48.00</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <div>
                                    <span className="text-gray-500 mr-2">1</span> Lobster Risotto
                                    <div className="text-[10px] text-green-500">Served 2m ago</div>
                                </div>
                                <span className="font-bold">$32.00</span>
                            </div>
                        </section>

                        <section>
                            <h4 className="text-[10px] font-bold text-gray-500 uppercase mb-3 tracking-widest">Drinks</h4>
                            <div className="flex justify-between text-sm mb-3">
                                <div><span className="text-gray-500 mr-2">1</span> Old Fashioned</div>
                                <span className="font-bold">$14.00</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <div><span className="text-gray-500 mr-2">3</span> Coke Zero</div>
                                <span className="font-bold">$12.00</span>
                            </div>
                        </section>

                        <section className="bg-[#121c12] p-3 rounded-lg border border-green-900/30">
                            <h4 className="text-[10px] font-bold text-gray-500 uppercase mb-2">Dessert</h4>
                            <div className="flex justify-between text-sm">
                                <div>
                                    <span className="text-green-500 mr-2">2</span> Chocolate Lava Cake
                                    <div className="text-[10px] text-orange-400">Preparing...</div>
                                </div>
                                <span className="font-bold">$24.00</span>
                            </div>
                        </section>
                    </div>

                    {/* Bill Summary */}
                    <div className="border-t border-gray-800 pt-4 mt-4 space-y-2 text-xs">
                        <div className="flex justify-between"><span>Subtotal</span><span>$138.00</span></div>
                        <div className="flex justify-between"><span>Service Charge (10%)</span><span>$13.80</span></div>
                        <div className="flex justify-between"><span>Tax (5%)</span><span>$6.90</span></div>
                        <div className="flex justify-between text-xl font-bold text-[#10b981] mt-4">
                            <span>Grand Total</span>
                            <span>$158.70</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-3 gap-2 mt-6">
                        <button className="bg-[#1a261a] py-3 rounded-xl text-[10px] font-bold flex flex-col items-center gap-1 uppercase">🏷️ Discount</button>
                        <button className="bg-[#1a261a] py-3 rounded-xl text-[10px] font-bold flex flex-col items-center gap-1 uppercase">🖨️ Print Bill</button>
                        <button className="bg-[#1a261a] py-3 rounded-xl text-[10px] font-bold flex flex-col items-center gap-1 uppercase">🍴 Split</button>
                    </div>
                    <button className="w-full bg-[#10b981] text-black py-4 rounded-xl font-bold mt-3 text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                        💳 Settle & Close Table
                    </button>
                </aside>

            </div>
        </>
    );
};
