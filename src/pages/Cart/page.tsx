import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Cart: React.FC = () => {
  const cardClass =
    "bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col";

  const btnClass =
    "w-full mt-auto bg-zinc-950 dark:bg-yellow-500 dark:text-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none";

  return (
    <>
      <Header />

      {/* CART OVERVIEW */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">🛒 Shopping Cart</h1>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Review all selected products before checkout. Manage product quantities, monitor pricing, check discounts, and proceed securely to payment.
          </p>
        </div>
      </section>

      {/* CART ITEMS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { num: "01", product: "Gaming Laptop", cat: "Electronics", qty: 1, price: "$1200", status: "Available" },
          { num: "02", product: "Wireless Headphones", cat: "Accessories", qty: 2, price: "$180", status: "In Stock" },
          { num: "03", product: "Smart Watch", cat: "Wearables", qty: 1, price: "$250", status: "Ready For Delivery" },
        ].map((item) => (
          <div key={item.num} className={cardClass}>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">📦 Cart Item {item.num}</h2>
            <p className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm"><strong>Product:</strong> {item.product}</p>
            <p className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm"><strong>Category:</strong> {item.cat}</p>
            <p className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm"><strong>Quantity:</strong> {item.qty}</p>
            <p className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm"><strong>Price:</strong> {item.price}</p>
            <p className="text-zinc-600 dark:text-zinc-300 mb-3 text-sm"><strong>Status:</strong> {item.status}</p>
            <button className={btnClass}>Remove Item</button>
          </div>
        ))}
      </section>

      {/* CART SUMMARY */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">💰 Cart Summary</h2>
          <p className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">Total Products: 4</p>
          <p className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">Subtotal: $1630</p>
          <p className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">Discount: $80</p>
          <p className="text-zinc-600 dark:text-zinc-300 mb-3 text-sm">Delivery Charges: $20</p>
          <p className="text-2xl font-bold text-yellow-500 mb-4">Total: $1570</p>
          <button className={btnClass}>Proceed To Checkout</button>
        </div>

        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">🎁 Available Offers</h2>
          {["Free delivery on orders above $1000", "10% discount on electronic accessories", "Cashback available on online payment", "Premium members receive bonus rewards", "Seasonal sale discounts applied automatically"].map((o) => (
            <p key={o} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">✔ {o}</p>
          ))}
        </div>
      </section>

      {/* DELIVERY & PAYMENT */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">🚚 Delivery Information</h2>
          {[
            { label: "Name", val: "Talha Shabbir" },
            { label: "City", val: "Gujrat" },
            { label: "Delivery Type", val: "Express Shipping" },
            { label: "Estimated Delivery", val: "2 - 3 Business Days" },
            { label: "Tracking", val: "Available After Checkout" },
          ].map((d) => (
            <p key={d.label} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm"><strong>{d.label}:</strong> {d.val}</p>
          ))}
        </div>

        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">💳 Payment Methods</h2>
          {["Credit / Debit Card", "Bank Transfer", "Cash On Delivery", "Mobile Wallet Payment", "Secure Online Payment Gateway"].map((m) => (
            <p key={m} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">✔ {m}</p>
          ))}
        </div>
      </section>

      {/* SAVED ITEMS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">⭐ Saved For Later</h2>
          {["Bluetooth Speaker — $90", "Gaming Mouse — $45", "Mechanical Keyboard — $110", "USB-C Hub — $60"].map((item) => (
            <p key={item} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">{item}</p>
          ))}
          <button className={btnClass}>Move All To Cart</button>
        </div>

        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">📊 Shopping Statistics</h2>
          {[
            { label: "Total Cart Value", val: "$1570" },
            { label: "Total Saved Items", val: "4" },
            { label: "Most Expensive Item", val: "Gaming Laptop" },
            { label: "Discount Percentage", val: "10%" },
            { label: "Estimated Reward Points", val: "320" },
          ].map((s) => (
            <p key={s.label} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm"><strong>{s.label}:</strong> {s.val}</p>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Cart;
