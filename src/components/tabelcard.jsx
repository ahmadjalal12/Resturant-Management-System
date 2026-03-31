const TableCard = ({ table }) => {

  // 🎨 STATUS STYLES
  const statusStyles = {
    "READY TO SERVE": {
      statusBadgeBg: "bg-green-500 text-black",
      textColor: "text-gray-300",
      sub: "text-green-400",
      buttonBg: "bg-green-500 hover:bg-green-600 text-black",
    },

    READY: {
      statusBadgeBg: "bg-green-500 text-black",
      textColor: "text-gray-300",
      sub: "text-green-400",
      buttonBg: "border border-green-500 text-green-400",
    },

    COOKING: {
      statusBadgeBg: "bg-[#2d2a1f] text-orange-400",
      textColor: "text-gray-400",
      sub: "text-orange-400",
    },

    PAYMENT: {
      statusBadgeBg: "bg-[#2a2a2a] text-purple-400",
      textColor: "text-gray-400",
      sub: "text-purple-400",
    },

    EATING: {
      statusBadgeBg: "bg-[#2a2a2a] text-blue-400",
      textColor: "text-gray-400",
      sub: "text-blue-400",
    },

    DECENDING: {
      statusBadgeBg: "bg-[#1f2937] text-blue-400",
      textColor: "text-gray-400",
      sub: "text-blue-400",
      buttonBg: "bg-blue-500 hover:bg-blue-600 text-white",
    },
  };

  // 🟢 PROGRESS
  let progressColor = "bg-green-500";
  let progressPercent = 0;

  switch (table.status) {
    case "READY TO SERVE":
      progressPercent = 100;
      break;
    case "READY":
      progressPercent = 80;
      break;
    case "COOKING":
      progressPercent = 50;
      progressColor = "bg-orange-500";
      break;
    case "DECENDING":
      progressPercent = 10;
      progressColor = "bg-blue-400";
      break;
    default:
      break;
  }

  const styles = statusStyles[table.status] || statusStyles.DECENDING;
  if (table.subtitle === "AVAILABLE") {
    return (
      <div className="
      w-[300px] h-[280px] p-6 rounded-xl flex flex-col justify-between
      border border-dashed border-[#2a2a2a]
      bg-[#0b1a13]
      opacity-90
    ">

        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-500">{table.number}</h2>
            <p className="text-xs uppercase text-gray-600 tracking-wide">
              Available
            </p>
          </div>

          <p className="text-xs text-gray-600">{table.seats} Seats</p>
        </div>

        <div className="flex flex-col items-center justify-center flex-1 gap-3 text-gray-600">
          <svg
            className="w-10 h-10 opacity-40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path d="M6 10v6M18 10v6M6 10c0-2 2-3 6-3s6 1 6 3M4 16h16M8 16v3M16 16v3" />
          </svg>

          <button className="
          w-full py-2 mt-4 rounded-lg text-sm
          border border-[#2a2a2a]
          text-gray-500
          bg-transparent
          hover:bg-[#12221a]
          transition
        ">
            Seat Guests
          </button>
        </div>
      </div>
    );
  }

  // ✅ AVAILABLE CARD (Figma style)
  if (table.status === "AVAILABLE") {
    return (
      <div className="
        rounded-xl w-[300px] h-[280px] p-6 flex flex-col justify-between
        border border-dashed border-[#2a2a2a]
        bg-gradient-to-br from-[#0f1f17] to-[#0a0f0d]
        opacity-80
      ">

        {/* Top */}
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-400">{table.number}</h2>
          <span className="text-xs text-gray-500">{table.seats} Seats</span>
        </div>

        {/* Center */}
        <div className="flex flex-col items-center justify-center flex-1 gap-3 text-gray-600">
          <svg className="w-10 h-10 opacity-30" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M6 10v6M18 10v6M6 10c0-2 2-3 6-3s6 1 6 3M4 16h16M8 16v3M16 16v3" />
          </svg>

          <p className="text-xs uppercase tracking-wide">Available</p>

          <button className="
            mt-2 px-4 py-2 rounded-lg text-sm
            border border-[#2a2a2a]
            bg-[#111]
            hover:bg-[#1a1a1a]
            text-gray-400
            transition
          ">
            Seat Guests
          </button>
        </div>
      </div>
    );
  }

  // 🔥 DEFAULT CARD
  return (
    <div className="
      relative rounded-xl p-6 w-[310px] h-[260px] flex flex-col justify-between
      border border-[#2a2a2a]
      bg-gradient-to-br from-[#0f1f17] via-[#0c1512] to-[#0a0f0d]
      shadow-[0_0_20px_rgba(34,197,94,0.08)]
    ">

      {/* Top */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-3xl font-bold text-white">{table.number}</h2>
        <span className={`${styles.statusBadgeBg} text-xs font-semibold px-2 py-1 rounded uppercase`}>
          {table.status}
        </span>
      </div>

      {/* Subtitle */}
      <div className={`flex justify-between items-center mb-2 text-xs font-semibold uppercase ${styles.textColor}`}>
        <p className={styles.sub}>{table.subtitle}</p>
        {table.time && <p>{table.time}</p>}
      </div>

      {/* Progress */}
      {!["PAYMENT", "EATING"].includes(table.status) && (
        <div className="w-full h-2 bg-[#1a1a1a] rounded-full mb-4 overflow-hidden">
          <div
            className={`${progressColor} h-full rounded-full transition-all duration-500`}
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      )}

      {/* Items */}
      {table.items?.length > 0 && (
        <ul className={`text-sm space-y-1 max-h-24 overflow-y-auto ${styles.textColor}`}>
          {table.items.map((item, i) => (
            <li key={i} className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* ACTION BUTTONS */}

      {table.status === "COOKING" && (
        <div className="flex gap-2 mt-4">
          <button className="flex-1 bg-[#1a1a1a] hover:bg-[#222] text-white py-2 rounded-lg text-sm">
            Add Item
          </button>
          <button className="flex-1 bg-[#1a1a1a] hover:bg-[#222] text-white py-2 rounded-lg text-sm">
            Details
          </button>
        </div>
      )}

      {table.status === "PAYMENT" && (
        <div className="flex gap-2 mt-4">
          <button className="flex-1 border border-purple-500/40 text-purple-300 py-2 rounded-lg text-sm">
            Print Bill
          </button>
          <button className="flex-1 bg-green-500 hover:bg-green-600 text-black py-2 font-semibold rounded-lg text-sm shadow-[0_0_10px_rgba(34,197,94,0.4)]">
            Pay Now
          </button>
        </div>
      )}

      {table.status === "Eating" && (
        <div className="flex gap-2 mt-4">
          <button className="flex-1 bg-[#1a1a1a] hover:bg-[#222] text-gray-300 py-2 rounded-lg text-sm">
            Add Drink
          </button>
          <button className="flex-1 bg-[#1a1a1a] hover:bg-[#222] text-gray-300 py-2 rounded-lg text-sm">
            Dessert Menu
          </button>
        </div>
      )}

      {/* Default */}
      {!["COOKING", "PAYMENT", "EATING"].includes(table.status) && (
        <button className={`${styles.buttonBg} mt-4 py-2 rounded-lg text-sm`}>
          {table.status === "DECENDING" ? "+ Take Order" : `▲ ${table.action}`}
        </button>
      )}
    </div>
  );
};

export default TableCard;