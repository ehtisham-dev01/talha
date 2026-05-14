import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const agents = [
  { img: "/images/a1.jfif", name: "John Smith", role: "Senior Property Consultant", exp: "12+ Years", spec: "Luxury Villas & Commercial Investments", loc: "Lahore DHA", deals: "500+", rating: "98%" },
  { img: "/images/a2.jfif", name: "Sarah Khan", role: "Residential Property Advisor", exp: "8+ Years", spec: "Family Homes & Apartments", loc: "Islamabad", deals: "300+", rating: "⭐⭐⭐⭐⭐" },
  { img: "/images/a3.jfif", name: "Ali Raza", role: "Investment Property Specialist", exp: "6+ Years", spec: "Plots & Investment Opportunities", loc: "Karachi", deals: "150+", rating: "Excellent" },
  { img: "/images/a1.jfif", name: "Fatima Noor", role: "Senior Urban Housing Advisor", exp: "10+ Years", spec: "Apartments & Smart Housing", loc: "Lahore", deals: "400+", rating: "97%" },
  { img: "/images/a2.jfif", name: "Ahmed Hassan", role: "Commercial Sales Executive", exp: "9+ Years", spec: "Commercial Buildings & Offices", loc: "Rawalpindi", deals: "280+", rating: "96%" },
  { img: "/images/a3.jfif", name: "Usman Tariq", role: "Overseas Investment Consultant", exp: "7+ Years", spec: "Overseas Pakistanis Investment", loc: "Dubai / Lahore", deals: "200+", rating: "Excellent" },
];

const Agents = () => {
  const cardClass =
    "bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col";

  const btnClass =
    "w-full mt-auto bg-zinc-950 dark:bg-yellow-500 dark:text-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none";

  return (
    <>
      <Header />

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-full rounded-2xl shadow-xl border border-zinc-200 flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Meet Our Professional Real Estate Agents</h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3">
            Dream Homes Real Estate is powered by a team of highly experienced, trusted, and certified real estate professionals dedicated to helping clients buy, sell, rent, and invest in premium properties across Pakistan.
          </p>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Every agent on our platform is verified, professionally trained, and experienced in market analysis, client handling, negotiation, and legal property documentation.
          </p>
        </div>
      </section>

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {agents.map((a) => (
          <div key={a.name} className={cardClass}>
            <img src={a.img} alt={a.name} className="w-full h-[220px] object-cover rounded-xl mb-4" />
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{a.name}</h3>
            <p className="text-yellow-500 font-semibold text-sm mb-3">{a.role}</p>
            {[
              { label: "Experience", val: a.exp },
              { label: "Specialization", val: a.spec },
              { label: "Location", val: a.loc },
              { label: "Deals Closed", val: a.deals },
              { label: "Rating", val: a.rating },
            ].map((d) => (
              <p key={d.label} className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm">
                <b>{d.label}:</b> {d.val}
              </p>
            ))}
            <button className={`${btnClass} mt-4`}>Contact Agent</button>
          </div>
        ))}
      </section>

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Why Our Agents Are Trusted</h2>
          {["Professionally trained consultants", "Verified and experienced agents", "Transparent communication", "Legal property verification support", "Strong negotiation expertise", "Secure buying and selling process", "Complete documentation assistance", "24/7 customer support"].map((item) => (
            <p key={item} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">✔ {item}</p>
          ))}
        </div>
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Agent Responsibilities</h2>
          {["Property Search & Recommendations", "Budget Planning Assistance", "Market Analysis & Insights", "Site Visits & Property Tours", "Legal Verification Support", "Negotiation Between Buyers & Sellers", "Documentation & Agreement Handling", "Final Deal Execution"].map((item) => (
            <p key={item} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">✔ {item}</p>
          ))}
        </div>
      </section>

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { num: "500+", label: "Professional Agents" },
          { num: "10,000+", label: "Properties Managed" },
          { num: "95%", label: "Successful Deal Ratio" },
          { num: "24/7", label: "Client Support" },
        ].map((s) => (
          <div key={s.label} className={cardClass}>
            <h2 className="text-3xl font-bold text-yellow-500 mb-2">{s.num}</h2>
            <p className="text-zinc-600 dark:text-zinc-300">{s.label}</p>
          </div>
        ))}
      </section>

      <Footer />
    </>
  );
};

export default Agents;
