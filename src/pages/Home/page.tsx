import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Home = () => {
  const showMessage = () => alert("Feature coming soon!");

  const cardClass =
    "bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col";

  const btnClass =
    "w-full mt-auto bg-zinc-950 dark:bg-yellow-500 dark:text-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none";

  const inputClass =
    "w-full p-3 my-3 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition";

  return (
    <>
      <Header />

      {/* HERO */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
            Find Your Dream Property Instantly
          </h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-2">
            Browse thousands of verified listings including luxury villas,
            apartments, commercial spaces, and investment opportunities across
            Pakistan.
          </p>
          <input type="text" placeholder="Search properties (city, type, budget)" className={inputClass} />
          <button onClick={showMessage} className={btnClass}>Search</button>
          <button onClick={showMessage} className={`${btnClass} mt-3`}>Explore Listings</button>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { icon: "🏠", title: "Houses", desc: "Find beautiful family homes in prime locations." },
          { icon: "🏢", title: "Apartments", desc: "Modern apartments with all facilities included." },
          { icon: "🏬", title: "Commercial", desc: "Offices, shops, and business spaces for rent/sale." },
          { icon: "🌿", title: "Plots", desc: "Invest in residential and commercial land." },
        ].map((cat) => (
          <div key={cat.title} className={cardClass}>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{cat.icon} {cat.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">{cat.desc}</p>
          </div>
        ))}
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { img: "/images/home1.jfif", title: "Luxury Smart Villa", loc: "Lahore DHA", price: "$450,000", desc: "AI-enabled smart villa with modern design and security systems." },
          { img: "/images/home2.jfif", title: "Modern Family House", loc: "Islamabad", price: "$180,000", desc: "Spacious house with garden, parking, and modern interior." },
          { img: "/images/p3.jfif", title: "Luxury Mansion", loc: "Karachi Clifton", price: "$1.2M", desc: "High-end mansion with pool, cinema, and luxury interiors." },
        ].map((p) => (
          <div key={p.title} className={cardClass}>
            <img src={p.img} alt={p.title} className="w-full h-[220px] object-cover rounded-xl mb-4" />
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{p.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-300 mb-1"><b>Location:</b> {p.loc}</p>
            <p className="text-zinc-600 dark:text-zinc-300 mb-3"><b>Price:</b> {p.price}</p>
            <p className="text-zinc-600 dark:text-zinc-300 mb-3 leading-relaxed">{p.desc}</p>
            <button onClick={showMessage} className={btnClass}>View Details</button>
          </div>
        ))}
      </section>

      {/* STATS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { num: "10,000+", label: "Verified Properties" },
          { num: "5,000+", label: "Happy Clients" },
          { num: "200+", label: "Professional Agents" },
          { num: "50+", label: "Cities Covered" },
        ].map((s) => (
          <div key={s.label} className={cardClass}>
            <h2 className="text-3xl font-bold text-yellow-500 mb-2">{s.num}</h2>
            <p className="text-zinc-600 dark:text-zinc-300">{s.label}</p>
          </div>
        ))}
      </section>

      {/* WHY CHOOSE US */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Why Choose Dream Homes?</h3>
          {["Verified and secure property listings", "Easy buying & selling process", "Trusted real estate agents", "Transparent pricing system", "24/7 customer support"].map((item) => (
            <p key={item} className="text-zinc-600 dark:text-zinc-300 mb-2">✔ {item}</p>
          ))}
        </div>
        <div className={cardClass}>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Our Commitment</h3>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            We aim to revolutionize real estate with a secure, transparent, and digital platform for buyers and sellers.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { title: "Buy Property", desc: "Find your perfect home with verified listings." },
          { title: "Sell Property", desc: "List your property and reach thousands of buyers." },
          { title: "Rent Property", desc: "Affordable rental options in top locations." },
          { title: "Investment", desc: "Get expert guidance for real estate investment." },
        ].map((s) => (
          <div key={s.title} className={cardClass}>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{s.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </section>

      {/* TESTIMONIALS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { quote: '"Found my apartment in just 3 days!"', name: "Ali Raza" },
          { quote: '"Very professional and trusted platform."', name: "Sarah Khan" },
          { quote: '"Best real estate platform in Pakistan."', name: "Ahmed Ali" },
        ].map((t) => (
          <div key={t.name} className={cardClass}>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">⭐ Client Feedback</h3>
            <p className="text-zinc-600 dark:text-zinc-300 mb-2 italic">{t.quote}</p>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">— {t.name}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Start Your Property Journey Today</h2>
          <p className="text-zinc-600 dark:text-zinc-300 mb-4">Join thousands of users already using Dream Homes.</p>
          <button onClick={showMessage} className={btnClass}>Get Started</button>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
