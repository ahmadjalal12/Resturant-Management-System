import React from "react";

export default function OrderHistory() {
  return (
    <div className="flex flex-col xl:flex-row min-h-screen bg-[#0a110a] text-gray-400 font-sans">

      {/* 🔹 SIDEBAR */}
      <aside className="hidden md:flex md:w-64 bg-[#0d160d] border-r border-gray-800 flex-col p-6">
        <div className="flex items-center gap-2 mb-10 text-white font-bold text-xl">
          <div className="bg-[#10b981] p-1.5 rounded-md text-black">R</div>
          <span>RestoFlow</span>
        </div>

        <nav className="flex-1 space-y-2">
          {["Dashboard", "Live Orders", "History & Logs", "Staff"].map((item) => (
            <div
              key={item}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-sm font-medium transition
                ${
                  item === "History & Logs"
                    ? "bg-[#1a2e1a] text-[#10b981]"
                    : "hover:bg-[#152015] hover:text-white"
                }`}
            >
              📁 {item}
            </div>
          ))}
        </nav>

        <div className="pt-6 border-t border-gray-800 text-sm hover:text-white cursor-pointer flex items-center gap-3">
          🚪 Logout
        </div>
      </aside>

      {/* 🔹 MAIN */}
      <main className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8 overflow-hidden">

        {/* HEADER */}
        <header className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            Order History
          </h1>

          <div className="flex items-center gap-3">
            <div className="bg-red-500 w-2 h-2 rounded-full animate-pulse"></div>
            <div className="text-right">
              <div className="text-sm font-bold text-white">Alex Johnson</div>
              <div className="text-[10px] text-gray-500">Manager</div>
            </div>
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-orange-200 rounded-full"></div>
          </div>
        </header>

        {/* SEARCH + ACTIONS */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 bg-[#121c12] border border-gray-800 rounded-xl px-4 py-2 flex items-center gap-3">
            🔍
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>

          <div className="flex gap-2">
            <button className="bg-[#121c12] border border-gray-800 px-4 py-2 rounded-xl text-sm">
              📥
            </button>
            <button className="bg-[#10b981] text-black px-4 py-2 rounded-xl font-bold text-sm">
              + Order
            </button>
          </div>
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap gap-2 mb-4 text-[10px]">
          <span className="bg-[#1a2e1a] text-[#10b981] px-3 py-1 rounded-lg">
            Status: Active
          </span>
          <span className="bg-[#121c12] px-3 py-1 rounded-lg">Date</span>
          <span className="bg-[#121c12] px-3 py-1 rounded-lg">Waiter</span>
        </div>

        {/* TABLE */}
        <div className="bg-[#0d160d] border border-gray-800 rounded-2xl overflow-x-auto">
          <table className="min-w-[700px] w-full text-left">
            <thead className="bg-[#121c12] text-[10px] uppercase text-gray-500">
              <tr>
                <th className="p-3">Order</th>
                <th className="p-3">Table</th>
                <th className="p-3">Items</th>
                <th className="p-3">Waiter</th>
                <th className="p-3">Total</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody className="text-xs">
              {[
                {
                  id: "#4582",
                  tbl: "T-05",
                  items: "Steak...",
                  waiter: "Sarah",
                  total: "$84.50",
                  status: "Cooking",
                },
                {
                  id: "#4581",
                  tbl: "T-12",
                  items: "Pasta...",
                  waiter: "John",
                  total: "$32.00",
                  status: "Ready",
                },
              ].map((row, i) => (
                <tr key={i} className="border-t border-gray-800 hover:bg-[#121c12]">
                  <td className="p-3 text-white font-bold">{row.id}</td>
                  <td className="p-3">{row.tbl}</td>
                  <td className="p-3">{row.items}</td>
                  <td className="p-3">{row.waiter}</td>
                  <td className="p-3 text-white">{row.total}</td>
                  <td className="p-3 text-[#10b981]">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="mt-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px]">
          <span>Showing results</span>
          <div className="flex gap-1">
            <button className="w-7 h-7 bg-[#121c12] rounded">{'<'}</button>
            <button className="w-7 h-7 bg-[#10b981] text-black">1</button>
            <button className="w-7 h-7 bg-[#121c12]">2</button>
          </div>
        </div>

      </main>

      {/* 🔹 RIGHT PANEL */}
      <aside className="w-full xl:w-[350px] bg-[#0d160d] border-t xl:border-t-0 xl:border-l border-gray-800 p-4 sm:p-6">

        <h2 className="text-xl font-bold text-white mb-4">Order Details</h2>

        <div className="space-y-4 text-xs">
          <div className="flex justify-between">
            <span>Items</span>
            <span className="text-white">$78.50</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>$7.85</span>
          </div>
          <div className="flex justify-between text-[#10b981] font-bold">
            <span>Total</span>
            <span>$84.60</span>
          </div>
        </div>

      </aside>

    </div>
  );
}

