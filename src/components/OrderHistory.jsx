import React from 'react';

export default function OrderHistory() {
  return (
    <>
    <div className="flex h-screen bg-[#0a110a] text-gray-400 font-sans overflow-hidden">
      
      {/* --- LEFT SIDEBAR --- */}
      <aside className="w-64 bg-[#0d160d] border-r border-gray-800 flex flex-col p-6">
        <div className="flex items-center gap-2 mb-10 text-white font-bold text-xl">
          <div className="bg-[#10b981] p-1.5 rounded-md text-black">R</div>
          <span>RestoFlow</span>
        </div>

        <nav className="flex-1 space-y-2">
          {['Dashboard', 'Live Orders', 'History & Logs', 'Staff'].map((item) => (
            <div 
              key={item} 
              className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-sm font-medium transition
                ${item === 'History & Logs' ? 'bg-[#1a2e1a] text-[#10b981]' : 'hover:bg-[#152015] hover:text-white'}`}
            >
              <span className="opacity-70">📁</span> {item}
            </div>
          ))}
        </nav>

        <div className="pt-6 border-t border-gray-800 text-sm hover:text-white cursor-pointer flex items-center gap-3">
          <span>🚪</span> Logout
        </div>
      </aside>

      {/* --- MAIN CONTENT: ORDER HISTORY --- */}
      <main className="flex-1 flex flex-col p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-white">Order History</h1>
          <div className="flex items-center gap-4">
            <div className="bg-red-500 w-2 h-2 rounded-full animate-pulse"></div>
            <div className="text-right">
              <div className="text-sm font-bold text-white leading-none">Alex Johnson</div>
              <div className="text-[10px] text-gray-500">Manager</div>
            </div>
            <div className="w-10 h-10 bg-orange-200 rounded-full"></div>
          </div>
        </header>

        {/* Search & Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex-1 bg-[#121c12] border border-gray-800 rounded-xl px-4 py-2.5 flex items-center gap-3">
            <span className="text-gray-500">🔍</span>
            <input type="text" placeholder="Search by Order ID, Table #, or Item..." className="bg-transparent outline-none text-sm w-full" />
          </div>
          <button className="bg-[#121c12] border border-gray-800 px-4 py-2.5 rounded-xl text-sm flex items-center gap-2">📥 Export</button>
          <button className="bg-[#10b981] text-black px-6 py-2.5 rounded-xl font-bold text-sm">+ New Order</button>
        </div>

        {/* Active Filters */}
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-[#1a2e1a] text-[#10b981] text-[10px] px-3 py-1.5 rounded-lg border border-[#10b981]/30 font-bold">Status: Active, Cooking ×</span>
          <div className="bg-[#121c12] text-[10px] px-3 py-1.5 rounded-lg border border-gray-800">Date: Today ▾</div>
          <div className="bg-[#121c12] text-[10px] px-3 py-1.5 rounded-lg border border-gray-800">Waiter: All ▾</div>
          <button className="text-[10px] text-gray-500 underline ml-auto">Clear Filters</button>
        </div>

        {/* Data Table */}
        <div className="bg-[#0d160d] border border-gray-800 rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#121c12] text-[10px] uppercase font-bold text-gray-500 tracking-widest">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Table</th>
                <th className="p-4">Items Summary</th>
                <th className="p-4">Waiter</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              {[
                { id: '#4582', time: '19:42 PM', tbl: 'T-05', items: 'Steak...', waiter: 'Sarah M.', total: '$84.50', status: 'Cooking', color: 'orange' },
                { id: '#4581', time: '19:35 PM', tbl: 'T-12', items: 'Spagheti...', waiter: 'John D.', total: '$32.00', status: 'Ready', color: 'green' },
                { id: '#4580', time: '19:15 PM', tbl: 'T-02', items: 'Mushroo...', waiter: 'Alex L.', total: '$28.50', status: 'Served', color: 'blue' },
              ].map((row, i) => (
                <tr key={i} className="border-t border-gray-800 hover:bg-[#121c12] transition cursor-pointer">
                  <td className="p-4 font-bold text-white">{row.id} <br/><span className="text-[9px] font-normal text-gray-500">{row.time}</span></td>
                  <td className="p-4"><span className="bg-[#1a2e1a] px-2 py-1 rounded text-gray-400">{row.tbl}</span></td>
                  <td className="p-4 text-gray-400">{row.items}</td>
                  <td className="p-4 flex items-center gap-2">
                    <span className="w-6 h-6 bg-purple-500 rounded-full text-[8px] flex items-center justify-center text-white">SM</span>
                    {row.waiter}
                  </td>
                  <td className="p-4 font-bold text-white">{row.total}</td>
                  <td className="p-4">
                    <span className={`text-[9px] px-3 py-1 rounded-full border border-${row.color}-500/30 text-${row.color}-500 font-bold uppercase`}>
                      ● {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex justify-between items-center text-[10px] text-gray-500 font-bold">
           <span>Showing 1 to 5 of 42 results</span>
           <div className="flex gap-1">
              <button className="w-8 h-8 rounded-lg bg-[#121c12] border border-gray-800">{'<'}</button>
              <button className="w-8 h-8 rounded-lg bg-[#10b981] text-black">1</button>
              <button className="w-8 h-8 rounded-lg bg-[#121c12]">2</button>
              <button className="w-8 h-8 rounded-lg bg-[#121c12]">3</button>
              <button className="w-8 h-8 rounded-lg bg-[#121c12] border border-gray-800">{'>'}</button>
           </div>
        </div>
      </main>

      {/* --- RIGHT PANEL: STATUS TIMELINE --- */}
      <aside className="w-[350px] bg-[#0d160d] border-l border-gray-800 p-6 flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white leading-none">Order #4582</h2>
            <p className="text-[10px] mt-1">Table 5 • 4 Guests</p>
          </div>
          <button className="text-gray-600 text-2xl">×</button>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-8">
           <button className="bg-[#10b981] text-black py-2.5 rounded-lg text-xs font-bold">Print Bill</button>
           <button className="bg-[#1a261a] text-gray-400 py-2.5 rounded-lg text-xs font-bold border border-gray-800">Edit</button>
        </div>

        {/* Status Timeline */}
        <div className="flex-1 space-y-6 relative ml-2">
          <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gray-800"></div>
          
          <div className="flex gap-4 relative">
             <div className="w-4 h-4 bg-[#10b981] rounded-full border-4 border-[#0a110a] z-10"></div>
             <div>
               <div className="text-xs font-bold text-white">Order Placed</div>
               <div className="text-[9px]">19:42 PM • Waiter Sarah M.</div>
             </div>
          </div>

          <div className="flex gap-4 relative">
             <div className="w-4 h-4 bg-orange-500 rounded-full border-4 border-[#0a110a] z-10"></div>
             <div className="bg-[#1a1a15] p-3 rounded-xl border border-orange-500/20 w-full">
               <div className="text-xs font-bold text-orange-500">Cooking</div>
               <div className="text-[9px]">Started 12 mins ago</div>
               <div className="text-[8px] bg-white/5 inline-block px-2 py-1 rounded mt-2 mt-1">⏱ Est. 9 mins remaining</div>
             </div>
          </div>

          <div className="flex gap-4 relative opacity-30">
             <div className="w-4 h-4 bg-gray-700 rounded-full border-4 border-[#0a110a] z-10"></div>
             <div className="text-xs font-bold">Ready to Serve</div>
          </div>
        </div>

        {/* Footer Order Stats */}
        <div className="mt-8 pt-6 border-t border-gray-800 text-[10px] space-y-2">
           <div className="flex justify-between font-bold text-white"><span>Items (4)</span> <span>$78.50</span></div>
           <div className="flex justify-between"><span>Tax (10%)</span> <span>$7.85</span></div>
           <div className="flex justify-between text-lg font-bold text-[#10b981] pt-2"><span>Total</span> <span>$84.60</span></div>
        </div>
      </aside>

    </div>
    </>
  );
};

// export default OrderHistoryDashboard;