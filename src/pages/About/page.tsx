import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const teamMembers = [
  { img: "/images/a1.jfif", name: "John Smith", role: "CEO & Founder" },
  { img: "/images/a2.jfif", name: "Sarah Khan", role: "Head of Operations" },
  { img: "/images/a3.jfif", name: "Ali Raza", role: "Lead Developer" },
  { img: "/images/a1.jfif", name: "Fatima Noor", role: "Marketing Director" },
  { img: "/images/a2.jfif", name: "Ahmed Hassan", role: "Senior Property Consultant" },
  { img: "/images/a3.jfif", name: "Usman Tariq", role: "Investment Advisor" },
];

const About = () => {
  const cardClass =
    "bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col";

  return (
    <>
      <Header />

      {/* HERO */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">About Dream Homes Real Estate</h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3">
            Dream Homes Real Estate is one of the leading digital property marketplaces designed to connect buyers, sellers, investors, and real estate agents through a secure and modern platform.
          </p>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Our mission is to simplify the property buying and selling experience using modern technology, verified property listings, and transparent communication.
          </p>
        </div>
      </section>

      {/* COMPANY STORY */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Our Story</h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3">
            Dream Homes started with the vision of transforming traditional real estate systems into a modern digital platform where users can confidently search, compare, and invest in properties.
          </p>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            We noticed that many buyers faced issues such as fake listings, hidden charges, and lack of trusted agents. Our platform was created to solve these problems.
          </p>
        </div>
        <div className={cardClass}>
          <img src="/images/p4.jfif" alt="Our Story" className="w-full h-[220px] object-cover rounded-xl" />
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">🎯 Our Mission</h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3">
            To create a transparent, reliable, and secure property marketplace where users can easily buy, sell, rent, and invest in real estate.
          </p>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            We focus on customer trust, innovation, and quality services for all users.
          </p>
        </div>
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">🚀 Our Vision</h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Our vision is to become the largest smart real estate platform in Pakistan and expand globally using AI-powered recommendations, analytics, and virtual property tours.
          </p>
        </div>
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

      {/* WHAT WE OFFER */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">What We Offer</h2>
          {["Residential Properties", "Commercial Buildings", "Apartments & Villas", "Property Investment Guidance", "Verified Real Estate Agents", "Property Documentation Support"].map((item) => (
            <p key={item} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">✔ {item}</p>
          ))}
        </div>
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Platform Features</h2>
          {["Smart Search Filters", "Real-Time Property Updates", "Secure User Authentication", "Responsive Design", "Easy Dashboard Management", "Fast Customer Support"].map((item) => (
            <p key={item} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">✔ {item}</p>
          ))}
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="w-[90%] mx-auto my-12">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white text-center mb-2">
          Meet Our Team
        </h2>
        <p className="text-zinc-600 dark:text-zinc-300 text-center mb-10 text-sm">
          The talented people behind Dream Homes Real Estate
        </p>

        <div className="flex flex-wrap gap-8 justify-center">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="bg-white dark:bg-zinc-800 dark:border-zinc-700 w-[260px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden flex flex-col items-center text-center"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-[200px] object-cover"
              />
              <div className="p-5">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-yellow-500 font-semibold text-sm uppercase tracking-wider">
                  {member.role}
                </p>
                <div className="flex justify-center gap-3 mt-4">
                  <a href="#" className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-yellow-500 hover:text-zinc-950 transition-all duration-300 text-xs font-bold">f</a>
                  <a href="#" className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-yellow-500 hover:text-zinc-950 transition-all duration-300 text-xs font-bold">in</a>
                  <a href="#" className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-yellow-500 hover:text-zinc-950 transition-all duration-300 text-xs font-bold">tw</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FUTURE GOALS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Future Goals</h2>
          {["AI-Based Property Recommendations", "Virtual 3D Property Tours", "Mobile App Development", "International Property Listings", "Real-Time Buyer & Seller Chat"].map((g) => (
            <p key={g} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">🚀 {g}</p>
          ))}
        </div>
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">Technology Stack</h2>
          {["React + TypeScript", "Firebase Authentication", "Node.js & Express", "MongoDB Database", "Cloud Deployment"].map((t) => (
            <p key={t} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">💻 {t}</p>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
