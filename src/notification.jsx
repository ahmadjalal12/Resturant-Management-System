import { FaRegBell } from "react-icons/fa";
import { MdOutlineDashboard, MdOutlineRestaurant, MdOutlineMenuBook, MdOutlineAnalytics, MdOutlineSettings, MdVolumeUp, MdVibration, MdNotificationsActive, MdCheckCircleOutline, MdHistory, MdLocalBar, MdReceipt, MdLayersClear } from "react-icons/md";
import { TiWorld } from "react-icons/ti";

export default function Setting() {
  return (
    <div className="flex min-h-screen bg-[#F9FBFC]">
      {/* --- SIDEBAR --- */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col fixed h-full z-20">
        <div className="p-6 flex items-start gap-3">
          <div className="bg-[#f26522] p-2 rounded-lg text-white">
            <MdOutlineRestaurant size={24} />
          </div>
          <div>
            <h2 className="font-bold text-[#1A2B3C] leading-tight">Chef's Kitchen</h2>
            <p className="text-[10px] text-[#a7b1b3] uppercase tracking-wider font-semibold">Management System</p>
          </div>
        </div>

        <nav className="mt-4 px-4 space-y-1 flex-grow">
          <NavItem icon={<MdOutlineDashboard size={22} />} label="Dashboard" />
          <NavItem icon={<MdOutlineRestaurant size={22} />} label="Orders" />
          <NavItem icon={<MdOutlineMenuBook size={22} />} label="Menu" />
          <NavItem icon={<MdOutlineAnalytics size={22} />} label="Analytics" />
          <NavItem icon={<MdOutlineSettings size={22} />} label="Settings" active />
        </nav>

        {/* Sidebar Bottom Card: Need Help? */}
        <div className="m-4 p-4 bg-[#FFF5F0] rounded-2xl border border-[#FEE2D5]">
           <div className="w-8 h-8 bg-[#FEE2D5] rounded-lg flex items-center justify-center text-[#F26522] mb-3">
              <MdOutlineSettings size={18} />
           </div>
           <h4 className="text-sm font-bold text-[#1A2B3C]">Need Help?</h4>
           <p className="text-[10px] text-gray-500 my-2">Check our documentation or contact support.</p>
           <button className="w-full py-2 bg-white border border-gray-200 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50">
             Contact Admin
           </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* --- HEADER --- */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-sm font-bold text-[#1A2B3C]">Settings</h2>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-full"><FaRegBell size={20} /></button>
            <div className="w-8 h-8 rounded-full bg-[#6B8E7B] border-2 border-[#D4A373] flex items-center justify-center overflow-hidden">
               <img src="https://via.placeholder.com/150" alt="profile" className="opacity-80" />
            </div>
          </div>
        </header>

        {/* --- SETTINGS CONTENT --- */}
        <main className="p-12 max-w-5xl">
          <header className="mb-10">
            <h1 className="text-4xl font-black text-[#0F172A] tracking-tight">Notification Settings</h1>
            <p className="text-slate-400 mt-2 text-lg">Configure how you receive alerts for your restaurant operations.</p>
          </header>

          <section className="space-y-10">
            {/* Global Preferences */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                 <TiWorld className="text-[#F26522]" size={22} />
                 <h3 className="font-bold text-[#1A2B3C] text-lg">Global Preferences</h3>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <ToggleRow icon={<MdVolumeUp />} title="Sound Notifications" desc="Play a sound when a new alert arrives" checked />
                <ToggleRow icon={<MdVibration />} title="Vibration" desc="Haptic feedback on mobile devices" />
                <ToggleRow icon={<MdNotificationsActive />} title="Push Notifications" desc="Receive alerts on your browser or device" checked />
              </div>
            </div>

            {/* Kitchen Alerts */}
            <NotificationGroup title="KITCHEN ALERTS">
                <ToggleRow icon={<MdCheckCircleOutline />} title="Order Ready" desc="Notify when a food order is marked as ready" checked />
                <ToggleRow icon={<MdHistory />} title="Item Delayed" desc="Alert when food takes longer than average prep time" checked />
            </NotificationGroup>

            {/* Bar Alerts */}
            <NotificationGroup title="BAR ALERTS">
                <ToggleRow icon={<MdLocalBar />} title="Drinks Ready" desc="Notify when beverages are prepared at the bar" checked />
            </NotificationGroup>
          </section>

          {/* Bottom Action Buttons */}
          <div className="mt-12 pt-8 border-t border-gray-100 flex justify-end gap-4">
             <button className="px-8 py-3 rounded-xl font-bold text-gray-500 bg-gray-50 hover:bg-gray-100">Discard Changes</button>
             <button className="px-8 py-3 rounded-xl font-bold text-white bg-[#F26522] shadow-lg shadow-orange-200">Save Preferences</button>
          </div>
        </main>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---

function NavItem({ icon, label, active = false }) {
  return (
    <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active ? 'bg-[#f26522] text-white shadow-lg shadow-orange-100' : 'text-[#a7b1b3] hover:bg-gray-50 hover:text-gray-700'
    }`}>
      {icon}
      <span className="font-bold text-sm">{label}</span>
    </button>
  );
}

function NotificationGroup({ title, children }) {
    return (
        <div>
            <h4 className="text-[11px] font-black text-slate-400 tracking-[0.15em] mb-4 uppercase">{title}</h4>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">{children}</div>
        </div>
    );
}

function ToggleRow({ icon, title, desc, checked = false }) {
  return (
    <div className="flex items-center justify-between p-5 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#FFF5F0] flex items-center justify-center text-[#F26522]">
          {icon}
        </div>
        <div>
          <h5 className="font-bold text-[#1A2B3C] text-sm">{title}</h5>
          <p className="text-[12px] text-slate-400">{desc}</p>
        </div>
      </div>
      {/* Custom Toggle Switch */}
      <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${checked ? 'bg-[#F26522]' : 'bg-gray-200'}`}>
        <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${checked ? 'translate-x-6' : 'translate-x-0'}`}></div>
      </div>
    </div>
  );
}