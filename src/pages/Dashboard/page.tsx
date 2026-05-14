import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Dashboard: React.FC = () => {
  const cardClass =
    "bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col";

  const btnClass =
    "w-full mt-auto bg-zinc-950 dark:bg-yellow-500 dark:text-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none";

  const inputClass =
    "w-full p-3 my-3 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition";

  return (
    <>
      <Header />

      {/* OVERVIEW */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Smart Inventory Dashboard</h1>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Manage inventory records, monitor analytics, track orders, control stock, and handle product operations from one centralized dashboard system.
          </p>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { icon: "📦", title: "View Inventory", desc: "Browse all products with category, quantity, pricing, and stock status information.", btn: "View Products" },
          { icon: "➕", title: "Add Product", desc: "Insert new products into the inventory management database.", btn: "Add Item" },
          { icon: "✏️", title: "Update Product", desc: "Modify existing product details including quantity and pricing.", btn: "Update Data" },
          { icon: "🗑️", title: "Delete Product", desc: "Remove outdated inventory items from the stock management system.", btn: "Delete Item" },
          { icon: "📤", title: "Export CSV", desc: "Download all inventory records into CSV format for reporting.", btn: "Export File" },
          { icon: "📊", title: "Analytics", desc: "Monitor stock statistics, reports, and graphical inventory trends.", btn: "View Reports" },
        ].map((a) => (
          <div key={a.title} className={cardClass}>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">{a.icon} {a.title}</h2>
            <p className="text-zinc-600 dark:text-zinc-300 mb-4 leading-relaxed">{a.desc}</p>
            <button className={btnClass}>{a.btn}</button>
          </div>
        ))}
      </section>

      {/* STATISTICS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { title: "Total Products", num: "1200+", desc: "Products currently available in inventory database." },
          { title: "In Stock", num: "950+", desc: "Products available for customers and active orders." },
          { title: "Low Stock", num: "120", desc: "Products requiring immediate restocking." },
          { title: "Out Of Stock", num: "35", desc: "Currently unavailable products in warehouse." },
        ].map((s) => (
          <div key={s.title} className={cardClass}>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">{s.title}</h2>
            <p className="text-3xl font-bold text-yellow-500 mb-2">{s.num}</p>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </section>

      {/* ANALYTICS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">📈 Stock Analytics</h2>
          {[
            { label: "Electronics", val: 90 },
            { label: "Clothing", val: 70 },
            { label: "Accessories", val: 55 },
            { label: "Stationery", val: 40 },
          ].map((item) => (
            <div key={item.label} className="mb-3">
              <div className="flex justify-between text-sm text-zinc-600 dark:text-zinc-300 mb-1">
                <span>{item.label}</span><span>{item.val}%</span>
              </div>
              <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full transition-all duration-500" style={{ width: `${item.val}%` }}></div>
              </div>
            </div>
          ))}
        </div>

        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">🍩 Stock Breakdown</h2>
          {[
            { label: "✔ Available Products", val: 80, color: "bg-green-500" },
            { label: "⚠ Low Stock", val: 15, color: "bg-yellow-500" },
            { label: "❌ Out Of Stock", val: 5, color: "bg-red-500" },
          ].map((item) => (
            <div key={item.label} className="mb-3">
              <div className="flex justify-between text-sm text-zinc-600 dark:text-zinc-300 mb-1">
                <span>{item.label}</span><span>{item.val}%</span>
              </div>
              <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2">
                <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.val}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INVENTORY TABLE */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-full max-w-3xl rounded-2xl shadow-xl border border-zinc-200">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">📋 Inventory Records</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-700">
                  {["ID", "Product", "Category", "Qty", "Price", "Status"].map((h) => (
                    <th key={h} className="py-2 px-3 text-zinc-700 dark:text-zinc-300 font-semibold uppercase text-xs tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 1, product: "Laptop", cat: "Electronics", qty: 50, price: "$800", status: "In Stock", statusColor: "text-green-500" },
                  { id: 2, product: "T-Shirt", cat: "Clothing", qty: 15, price: "$25", status: "Low Stock", statusColor: "text-yellow-500" },
                  { id: 3, product: "Headphones", cat: "Accessories", qty: 0, price: "$120", status: "Out Of Stock", statusColor: "text-red-500" },
                ].map((row) => (
                  <tr key={row.id} className="border-b border-zinc-100 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors">
                    <td className="py-2 px-3 text-zinc-600 dark:text-zinc-300">{row.id}</td>
                    <td className="py-2 px-3 text-zinc-800 dark:text-white font-medium">{row.product}</td>
                    <td className="py-2 px-3 text-zinc-600 dark:text-zinc-300">{row.cat}</td>
                    <td className="py-2 px-3 text-zinc-600 dark:text-zinc-300">{row.qty}</td>
                    <td className="py-2 px-3 text-zinc-600 dark:text-zinc-300">{row.price}</td>
                    <td className={`py-2 px-3 font-semibold ${row.statusColor}`}>{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ADD PRODUCT FORM */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">➕ Insert New Product</h2>
          <form>
            <input type="text" placeholder="Product Name" className={inputClass} />
            <input type="text" placeholder="Category" className={inputClass} />
            <input type="number" placeholder="Price" className={inputClass} />
            <input type="number" placeholder="Quantity" className={inputClass} />
            <button type="submit" className={btnClass}>Add Product</button>
          </form>
        </div>
      </section>

      {/* RECENT ORDERS & ALERTS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">📦 Recent Orders</h2>
          {["Order #1001 — Laptop — $800", "Order #1002 — Shoes — $120", "Order #1003 — Headphones — $90", "Order #1004 — Smart Watch — $250", "Order #1005 — Backpack — $60"].map((o) => (
            <p key={o} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">{o}</p>
          ))}
        </div>
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">⚠️ Low Stock Alerts</h2>
          {["Mouse — Remaining Qty: 5", "Keyboard — Remaining Qty: 3", "Monitor — Remaining Qty: 2", "USB Cable — Remaining Qty: 7"].map((a) => (
            <p key={a} className="text-yellow-500 mb-2 text-sm">⚠ {a}</p>
          ))}
        </div>
      </section>

      {/* SYSTEM STATUS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">🛡️ System Status</h2>
          {[
            { icon: "🟢", label: "Database Connected" },
            { icon: "🟢", label: "Server Running" },
            { icon: "🟢", label: "Authentication Active" },
            { icon: "🟡", label: "Storage Usage: 72%" },
            { icon: "🟢", label: "Backup Completed" },
          ].map((s) => (
            <p key={s.label} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">{s.icon} {s.label}</p>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Dashboard;
