import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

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
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">We're Here to Help You</h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3">
            Whether you are looking to buy, sell, rent, or invest in property, our expert team is ready to assist you 24/7.
          </p>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Fill out the inquiry form for a quick response.
          </p>
        </div>
      </section>

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Contact Information</h2>
          {["📧 Email: info@dreamhomes.com", "📞 Phone: +92 300 1234567", "📞 WhatsApp: +92 300 1234567", "📍 Office: DHA Phase 5, Lahore, Pakistan", "🕒 Working Hours: Mon - Sat (9:00 AM - 6:00 PM)"].map((item) => (
            <p key={item} className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">{item}</p>
          ))}
        </div>
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Customer Support</h2>
          <p className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">📧 support@dreamhomes.com</p>
          <p className="text-zinc-600 dark:text-zinc-300 mb-3 text-sm">📞 +92 321 9876543</p>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
            Our support team helps with login issues, property listing problems, payment queries, and account management.
          </p>
        </div>
      </section>

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Send Us a Message</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter your name" className={inputClass} />
            <input type="email" placeholder="Enter your email" className={inputClass} />
            <input type="text" placeholder="Enter your phone number" className={inputClass} />
            <input type="text" placeholder="Enter subject" className={inputClass} />
            <textarea rows={5} placeholder="Write your message here" className={`${inputClass} min-h-[120px]`}></textarea>
            <button type="submit" className={btnClass}>Send Message</button>
          </form>
        </div>
      </section>

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { title: "Sales Department", desc: "Helps you buy and sell properties quickly and safely.", email: "sales@dreamhomes.com" },
          { title: "Rentals Department", desc: "Find houses, apartments, and commercial properties for rent.", email: "rentals@dreamhomes.com" },
          { title: "Investor Relations", desc: "Guidance for real estate investment opportunities.", email: "investors@dreamhomes.com" },
        ].map((d) => (
          <div key={d.title} className={cardClass}>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{d.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-300 mb-2 text-sm">{d.desc}</p>
            <p className="text-yellow-500 text-sm">📧 {d.email}</p>
          </div>
        ))}
      </section>

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { city: "Main Office - Lahore", addr: "DHA Phase 5, Lahore, Pakistan", phone: "+92 300 1234567" },
          { city: "Branch Office - Islamabad", addr: "Blue Area, Islamabad", phone: "+92 311 1122334" },
          { city: "Branch Office - Karachi", addr: "Clifton, Karachi", phone: "+92 333 4455667" },
        ].map((o) => (
          <div key={o.city} className={cardClass}>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{o.city}</h3>
            <p className="text-zinc-600 dark:text-zinc-300 mb-1 text-sm">📍 {o.addr}</p>
            <p className="text-zinc-600 dark:text-zinc-300 text-sm">📞 {o.phone}</p>
          </div>
        ))}
      </section>

      <Footer />
    </>
  );
};

export default Contact;
