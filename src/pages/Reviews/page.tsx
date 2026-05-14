import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const reviews = [
  { name: "Ali Raza", rating: 5, date: "March 2026", property: "Luxury Smart Villa, Lahore DHA", comment: "Found my dream apartment in just 3 days! The platform is incredibly easy to use and the listings are all verified. Highly recommended for anyone looking to buy property in Pakistan." },
  { name: "Sarah Khan", rating: 5, date: "February 2026", property: "Modern Apartment, Islamabad", comment: "Very professional and trusted platform. The agents were extremely helpful and guided me through every step of the buying process. I felt secure throughout the entire transaction." },
  { name: "Ahmed Ali", rating: 5, date: "January 2026", property: "Commercial Plaza, Karachi", comment: "Best real estate platform in Pakistan. The investment consultation service is outstanding. I got excellent returns on my commercial property investment thanks to their expert guidance." },
  { name: "Fatima Noor", rating: 4, date: "December 2025", property: "Family House, Rawalpindi", comment: "Great experience overall. The search filters made it very easy to find properties within my budget. The agent assigned to me was knowledgeable and responsive." },
  { name: "Usman Tariq", rating: 5, date: "November 2025", property: "Luxury Mansion, Karachi Clifton", comment: "As an overseas Pakistani, I was worried about investing remotely. Dream Homes made the entire process seamless with virtual tours and complete documentation support." },
  { name: "Zara Ahmed", rating: 4, date: "October 2025", property: "Studio Apartment, Lahore", comment: "Smooth and transparent process from start to finish. The platform has a clean interface and the property photos are accurate. Will definitely use again for my next purchase." },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-1 my-2">
    {[1, 2, 3, 4, 5].map((star) => (
      <span key={star} className={star <= rating ? "text-yellow-500" : "text-zinc-300 dark:text-zinc-600"}>
        ★
      </span>
    ))}
  </div>
);

const Reviews = () => {
  const cardClass =
    "bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col";

  const inputClass =
    "w-full p-3 my-3 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition";

  const btnClass =
    "w-full mt-auto bg-zinc-950 dark:bg-yellow-500 dark:text-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none";

  return (
    <>
      <Header />

      {/* HERO */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
            Client Reviews & Testimonials
          </h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3">
            Hear from thousands of satisfied clients who found their dream properties through Dream Homes Real Estate.
          </p>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Our platform is built on trust, transparency, and exceptional customer service.
          </p>
        </div>

        {/* OVERALL STATS */}
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Overall Rating</h2>
          <p className="text-5xl font-bold text-yellow-500 mb-2">4.9</p>
          <StarRating rating={5} />
          <p className="text-zinc-600 dark:text-zinc-300 text-sm mb-4">Based on 5,000+ reviews</p>
          {[
            { label: "5 Stars", val: 85 },
            { label: "4 Stars", val: 10 },
            { label: "3 Stars", val: 3 },
            { label: "2 Stars", val: 1 },
            { label: "1 Star", val: 1 },
          ].map((r) => (
            <div key={r.label} className="flex items-center gap-3 mb-2">
              <span className="text-xs text-zinc-600 dark:text-zinc-300 w-12">{r.label}</span>
              <div className="flex-1 bg-zinc-200 dark:bg-zinc-700 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${r.val}%` }}></div>
              </div>
              <span className="text-xs text-zinc-600 dark:text-zinc-300 w-8">{r.val}%</span>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEW CARDS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {reviews.map((review) => (
          <div key={review.name} className={cardClass}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center text-zinc-950 font-bold text-lg flex-shrink-0">
                {review.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-zinc-900 dark:text-white">{review.name}</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{review.date}</p>
              </div>
            </div>
            <StarRating rating={review.rating} />
            <p className="text-xs text-yellow-500 font-semibold mb-3 uppercase tracking-wider">
              📍 {review.property}
            </p>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm italic">
              "{review.comment}"
            </p>
          </div>
        ))}
      </section>

      {/* WRITE A REVIEW */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-full max-w-xl rounded-2xl shadow-xl border border-zinc-200">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Write a Review</h2>
          <p className="text-zinc-600 dark:text-zinc-300 text-sm mb-4">
            Share your experience with Dream Homes Real Estate
          </p>
          <form onSubmit={(e) => { e.preventDefault(); alert("Review submitted! Thank you."); }}>
            <input type="text" placeholder="Your Full Name" className={inputClass} required />
            <input type="email" placeholder="Your Email Address" className={inputClass} required />
            <input type="text" placeholder="Property Name / Location" className={inputClass} />
            <div className="my-3">
              <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold block mb-2">
                Your Rating
              </label>
              <div className="flex gap-2 text-2xl">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="text-zinc-300 dark:text-zinc-600 cursor-pointer hover:text-yellow-500 transition-colors">★</span>
                ))}
              </div>
            </div>
            <textarea
              rows={5}
              placeholder="Write your review here..."
              className={`${inputClass} min-h-[120px]`}
              required
            ></textarea>
            <button type="submit" className={btnClass}>Submit Review</button>
          </form>
        </div>
      </section>

      {/* STATS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        {[
          { num: "5,000+", label: "Happy Clients" },
          { num: "4.9/5", label: "Average Rating" },
          { num: "98%", label: "Satisfaction Rate" },
          { num: "200+", label: "Verified Agents" },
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

export default Reviews;
