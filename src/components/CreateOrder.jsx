import {foodItems} from './CreateItems'

export default function CreateOrder() {

  return (
    <div className="flex h-screen bg-[#022c22] text-white">

      {/* 🔹 LEFT SIDE */}
      <div className="w-3/4 p-6">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-6 w-[100%]">

          {/* LEFT */}
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-lg font-semibold">Table 12</h1>
              <p className="text-xs text-green-400">
                Ordering • 4 Guests
              </p>
            </div>

            <span className="bg-yellow-700/80 text-xs px-3 py-1 rounded-md">
              VIP Customer
            </span>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">

            {/* Search */}
            <div className="bg-[#064e3b] px-4 py-2 rounded-lg flex items-center gap-2 w-64">
              <span className="text-gray-400 text-sm">🔍</span>
              <input
                type="text"
                placeholder="Search menu items..."
                className="bg-transparent outline-none text-sm w-full placeholder-gray-400"
              />
            </div>

            {/* Bell */}
            <div className="relative">
              <div className="w-9 h-9 bg-[#064e3b] rounded-full flex items-center justify-center">
                🔔
              </div>
              <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
            </div>

            {/* Avatar */}
            <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center text-sm font-semibold">
              JS
            </div>

          </div>
        </div>

        {/* CATEGORY BUTTONS */}
        <div className="flex gap-2">
          <button className="bg-green-500 text-black px-4 py-1.5 rounded-full text-sm font-medium">
            All Items
          </button>
          <button className="bg-[#064e3b] px-4 py-1.5 rounded-full text-sm">
            🍳 Cooking
          </button>
          <button className="bg-[#064e3b] px-4 py-1.5 rounded-full text-sm">
            🥐 Bakery
          </button>
          <button className="bg-[#064e3b] px-4 py-1.5 rounded-full text-sm">
            🍹 Drinks
          </button>
          <button className="bg-[#064e3b] px-4 py-1.5 rounded-full text-sm">
            🥗 Salads
          </button>
          <button className="bg-[#064e3b] px-4 py-1.5 rounded-full text-sm">
            🍰 Desserts
          </button>
        </div>

        {/* MENU ITEMS GRID */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-6">
  {foodItems.map((item) => (
    <div
      key={item.id}
      className="bg-[#11261a] rounded-2xl overflow-hidden cursor-pointer hover:bg-[#163022] transition-colors group"
    >
      {/* Image Container */}
      <div className="relative h-48 w-full">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        {/* Floating Price Tag */}
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-md text-sm font-bold">
          ${item.price.toFixed(2)}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        <h3 className="text-white text-xl font-bold mb-2">{item.name}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2">
          {item.des}
        </p>

        {/* Styled Add Button */}
        <button className="w-full bg-[#1e3a2b] hover:bg-[#2d5a42] text-[#10b981] font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all">
          <span className="text-lg">+</span> Add
        </button>
      </div>
    </div>
  ))}
</div>

      </div>

      {/* 🔹 RIGHT PANEL */}
      <div className="w-1/4 bg-[#063b2e] p-4 flex flex-col justify-between">

        {/* TOP */}
        <div>

          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="font-semibold">Current Order</h2>
              <p className="text-xs text-gray-400">Order #839 • In Progress</p>
            </div>
            <span className="text-gray-400 cursor-pointer">🗑</span>
          </div>

          {/* SECTION: KITCHEN */}
          <p className="text-xs text-gray-400 mb-2">🍽 KITCHEN TICKET</p>

          {/* Item */}
          <div className="bg-[#064e3b] p-3 rounded-lg mb-3">
            <div className="flex justify-between">
              <h3 className="text-sm">Truffle Burger</h3>
              <span className="text-sm">$28.00</span>
            </div>

            <p className="text-xs text-gray-400">$16.50</p>

            <div className="flex items-center gap-2 mt-2">
              <button className="bg-[#022c22] px-2 rounded">-</button>
              <span>1</span>
              <button className="bg-[#022c22] px-2 rounded">+</button>
            </div>

            <span className="text-[10px] text-red-400 mt-1 inline-block">
              No onions
            </span>
          </div>

          {/* Item 2 */}
          <div className="bg-[#064e3b] p-3 rounded-lg mb-4">
            <div className="flex justify-between">
              <h3 className="text-sm">Mushroom Risotto</h3>
              <span className="text-sm">$18.50</span>
            </div>

            <p className="text-xs text-gray-400">$18.50</p>

            <div className="flex items-center gap-2 mt-2">
              <button className="bg-[#022c22] px-2 rounded">-</button>
              <span>1</span>
              <button className="bg-[#022c22] px-2 rounded">+</button>
            </div>
          </div>

          {/* BAR */}
          <p className="text-xs text-gray-400 mb-2">🍹 BAR TICKET</p>

          <div className="bg-[#064e3b] p-3 rounded-lg">
            <div className="flex justify-between">
              <h3 className="text-sm">Mai Tai</h3>
              <span className="text-sm">$24.00</span>
            </div>

            <p className="text-xs text-gray-400">$12.00</p>

            <div className="flex items-center gap-2 mt-2">
              <button className="bg-[#022c22] px-2 rounded">-</button>
              <span>2</span>
              <button className="bg-[#022c22] px-2 rounded">+</button>
            </div>
          </div>

        </div>

        {/* BOTTOM TOTAL */}
        <div>
          <div className="text-sm space-y-1 mb-4">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>
              <span>$71.50</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Tax (8%)</span>
              <span>$5.72</span>
            </div>
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>$77.22</span>
            </div>
          </div>

          <button className="w-full bg-green-500 text-black py-2 rounded-lg font-medium">
            Send to Kitchen →
          </button>
        </div>

      </div>

    </div>
  );
}