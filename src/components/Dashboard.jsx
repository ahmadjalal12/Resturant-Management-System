import TableCard from "./tabelcard.jsx";
import TablesData from './Tabelsdata'

const Dashboard = () => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#0a0c0a] text-white font-sans">

      {/* Sidebar */}
      <aside className="w-full md:w-64 border-b md:border-r border-gray-800 p-4 md:p-6 flex flex-col gap-6 md:gap-8">

        {/* Logo */}
        <div className="flex items-center gap-2 text-xl font-bold">
          <div className="text-black flex items-center justify-center w-8 h-8 bg-green-500 rounded-lg">         
            Q
          </div>
          QuickServe
        </div>

        {/* Nav */}
        <nav className="flex flex-row md:flex-col gap-3 md:gap-4">
          <button className="flex-1 md:flex-none flex items-center justify-center md:justify-start gap-3 p-2 md:p-3 bg-green-900/20 text-green-400 rounded-lg border border-green-900/50">
            Tables
          </button>

          <button className="flex-1 md:flex-none flex items-center justify-center md:justify-start gap-3 p-2 md:p-3 text-gray-400 hover:text-white transition">
            Orders
          </button>

          <button className="flex-1 md:flex-none flex items-center justify-center md:justify-start gap-3 p-2 md:p-3 text-gray-400 hover:text-white transition">
            Notifications
          </button>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-4 md:p-8">

        {/* Header */}
        <header className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">

          {/* Title */}
          <div>
            <h1 className="text-xl md:text-2xl font-bold italic">
              Floor Plan • Main Hall
            </h1>
            <p className="text-gray-500 text-xs md:text-sm">
              Shift: Lunch | 12:45 PM
            </p>
          </div>

          {/* Alert */}
          <div className="bg-green-900/30 border border-green-800 px-3 md:px-4 py-2 md:py-3 rounded-xl text-xs flex flex-wrap items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Kitchen Alert:
            <span className="text-[#19cf57]">
              Table 12 & Table 4
            </span>
            orders are ready!
            <span className="md:ml-6 text-[#19cf57] cursor-pointer">
              Dismiss
            </span>
          </div>

          {/* Toggle buttons */}
          <div className="bg-[#19261d] rounded-xl flex w-fit">
            <button className="m-1 md:m-2 bg-[#1A2E22] text-xs md:text-sm px-3 py-1 rounded">
              Map view
            </button>
            <button className="m-1 md:m-2 text-xs md:text-sm px-3 py-1 rounded">
              List view
            </button>
          </div>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {[
            'All Tables (12)',
            'Ready (2)',
            'Placed (4)',
            'Occupied (3)',
            'Free (3)',
          ].map((tab, i) => (
            <button
              key={i}
              className={`px-3 md:px-4 py-2 rounded-full text-xs font-medium border ${i === 0
                ? 'bg-green-500 text-black border-green-500'
                : 'border-gray-800 text-gray-400 hover:border-gray-600'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* <TableCard/> */}
        <div className="flex flex-wrap gap-9">
          {TablesData.map((table) => (
            <div key={table.number} className="flex-shrink-0">
              <TableCard table={table} />
            </div>
          ))}
        </div>

      </main>
    </div>
  );
};

export default Dashboard;