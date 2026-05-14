import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";
import { useAuth } from "../../context/AuthContext";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const cardClass =
    "bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col";

  const btnClass =
    "w-full mt-auto bg-zinc-950 dark:bg-yellow-500 dark:text-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none";

  // Not logged in
  if (!user) {
    return (
      <>
        <Header />
        <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
          <div className={cardClass}>
            <div className="text-center py-8">
              <div className="text-6xl mb-4">🔒</div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                Not Logged In
              </h2>
              <p className="text-zinc-600 dark:text-zinc-300 mb-6">
                Please login to view your profile.
              </p>
              <button
                onClick={() => navigate("/login")}
                className={btnClass}
              >
                Go to Login
              </button>
            </div>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      {/* PROFILE HERO */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        {/* PROFILE CARD */}
        <div className="bg-white dark:bg-zinc-800 dark:border-zinc-700 p-8 w-full max-w-md rounded-2xl shadow-xl border border-zinc-200 flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="relative mb-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-28 h-28 rounded-full object-cover border-4 border-yellow-500 shadow-lg"
            />
            <span className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white dark:border-zinc-800"></span>
          </div>

          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-1">
            {user.name}
          </h2>
          <p className="text-yellow-500 font-semibold text-sm uppercase tracking-wider mb-1">
            {user.role}
          </p>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">
            Member since {user.joinDate}
          </p>

          <div className="flex gap-3 mb-6">
            <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 rounded-full text-xs font-semibold">
              ✔ Verified
            </span>
            <span className="px-3 py-1 bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 rounded-full text-xs font-semibold">
              ● Active
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 shadow-md border-none"
          >
            Logout
          </button>
        </div>

        {/* USER DETAILS */}
        <div className={cardClass}>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
            👤 Personal Information
          </h3>
          {[
            { icon: "📛", label: "Full Name", val: user.name },
            { icon: "📧", label: "Email Address", val: user.email },
            { icon: "📞", label: "Phone Number", val: user.phone },
            { icon: "📍", label: "Location", val: user.location },
            { icon: "🏷️", label: "Account Type", val: user.role },
            { icon: "📅", label: "Member Since", val: user.joinDate },
          ].map((d) => (
            <div key={d.label} className="flex items-start gap-3 mb-4 pb-3 border-b border-zinc-100 dark:border-zinc-700 last:border-0 last:mb-0 last:pb-0">
              <span className="text-lg">{d.icon}</span>
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-semibold">
                  {d.label}
                </p>
                <p className="text-zinc-800 dark:text-white font-medium">{d.val}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVITY & STATS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">📊 Account Statistics</h3>
          {[
            { label: "Properties Viewed", val: "48" },
            { label: "Properties Saved", val: "12" },
            { label: "Inquiries Sent", val: "7" },
            { label: "Deals Completed", val: "2" },
            { label: "Reviews Written", val: "3" },
          ].map((s) => (
            <div key={s.label} className="flex justify-between items-center mb-3 pb-3 border-b border-zinc-100 dark:border-zinc-700 last:border-0 last:mb-0 last:pb-0">
              <span className="text-zinc-600 dark:text-zinc-300 text-sm">{s.label}</span>
              <span className="text-yellow-500 font-bold">{s.val}</span>
            </div>
          ))}
        </div>

        <div className={cardClass}>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">🏠 Saved Properties</h3>
          {[
            { name: "Luxury Villa, Lahore DHA", price: "$450,000" },
            { name: "Modern Apartment, Islamabad", price: "$120,000" },
            { name: "Commercial Plaza, Karachi", price: "$500,000" },
          ].map((p) => (
            <div key={p.name} className="flex justify-between items-center mb-3 pb-3 border-b border-zinc-100 dark:border-zinc-700 last:border-0 last:mb-0 last:pb-0">
              <div>
                <p className="text-zinc-800 dark:text-white text-sm font-medium">{p.name}</p>
                <p className="text-yellow-500 text-xs font-semibold">{p.price}</p>
              </div>
              <span className="text-zinc-400 text-xs">❤</span>
            </div>
          ))}
          <button className={`${btnClass} mt-4`}>View All Saved</button>
        </div>
      </section>

      {/* EDIT PROFILE */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-full max-w-xl rounded-2xl shadow-xl border border-zinc-200">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">✏️ Edit Profile</h3>
          <form onSubmit={(e) => { e.preventDefault(); alert("Profile updated successfully!"); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold block mb-1">Full Name</label>
                <input
                  type="text"
                  defaultValue={user.name}
                  className="w-full p-3 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
                />
              </div>
              <div>
                <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold block mb-1">Email Address</label>
                <input
                  type="email"
                  defaultValue={user.email}
                  className="w-full p-3 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
                />
              </div>
              <div>
                <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold block mb-1">Phone Number</label>
                <input
                  type="text"
                  defaultValue={user.phone}
                  className="w-full p-3 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
                />
              </div>
              <div>
                <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold block mb-1">Location</label>
                <input
                  type="text"
                  defaultValue={user.location}
                  className="w-full p-3 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold block mb-1">New Password (optional)</label>
              <input
                type="password"
                placeholder="Enter new password"
                className="w-full p-3 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
              />
            </div>
            <button type="submit" className={`${btnClass} mt-6`}>
              Save Changes
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Profile;
