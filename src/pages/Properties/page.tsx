import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Properties = () => {
  const cardClass =
    "bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col";

  const btnClass =
    "w-full mt-auto bg-zinc-950 dark:bg-yellow-500 dark:text-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none";

  const inputClass =
    "w-full p-3 my-3 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition";

  return (
    <>
      <Header />

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Explore Premium Properties</h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3">
            Browse luxury homes, apartments, villas, commercial buildings, and investment opportunities across Pakistan.
          </p>
          <input type="text" placeholder="Search by city or property type" className={inputClass} />
          <button className={btnClass}>Search Property</button>
        </div>
      </section>

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { img: "/images/p1.jfif", title: "Modern Apartment", loc: "Islamabad", price: "$120,000", beds: 3, baths: 2, area: "1800 sq ft" },
          { img: "/images/p2.jfif", title: "Luxury Family House", loc: "Lahore DHA", price: "$250,000", beds: 5, baths: 4, area: "3500 sq ft" },
          { img: "/images/p3.jfif", title: "Commercial Plaza", loc: "Karachi", price: "$500,000", beds: 0, baths: 0, area: "8000 sq ft" },
        ].map((p) => (
          <div key={p.title} className={cardClass}>
            <img src={p.img} alt={p.title} className="w-full h-[220px] object-cover rounded-xl mb-4" />
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{p.title}</h2>
            <p className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm"><b>Location:</b> {p.loc}</p>
            <p className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm"><b>Price:</b> {p.price}</p>
            {p.beds > 0 && <p className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm"><b>Bedrooms:</b> {p.beds}</p>}
            {p.baths > 0 && <p className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm"><b>Bathrooms:</b> {p.baths}</p>}
            <p className="text-zinc-600 dark:text-zinc-300 mb-3 text-sm"><b>Area:</b> {p.area}</p>
            <button className={btnClass}>View Details</button>
          </div>
        ))}
      </section>

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <img src="/images/p4.jfif" alt="Luxury Mansion" className="w-full h-[220px] object-cover rounded-xl mb-4" />
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Luxury Smart Mansion</h2>
          <p className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">Premium smart mansion with AI-powered home automation.</p>
          {["6 Master Bedrooms", "7 Luxury Bathrooms", "Infinity Pool", "4 Car Garage", "Smart Surveillance", "6000 sq ft"].map((f) => (
            <p key={f} className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm">✔ {f}</p>
          ))}
          <button className={btnClass}>Book Visit</button>
        </div>
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Property Features</h2>
          {["Smart Home Automation", "Imported Interior Design", "Landscape Garden", "High-Speed Internet", "24/7 Security System", "Luxury Furniture", "Solar Power Backup"].map((f) => (
            <p key={f} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">✔ {f}</p>
          ))}
        </div>
      </section>

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Why Invest With Us?</h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3">
            Dream Homes provides trusted and verified property investment opportunities with complete legal documentation support.
          </p>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Our professional consultants help clients maximize investment returns and choose the best locations.
          </p>
        </div>
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Nearby Facilities</h2>
          {["Schools & Universities", "Hospitals", "Shopping Malls", "Fitness Clubs", "Public Transport"].map((f) => (
            <p key={f} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">✔ {f}</p>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Properties;
