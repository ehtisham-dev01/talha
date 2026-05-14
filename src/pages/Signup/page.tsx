import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Account created successfully! Please login.");
    navigate("/login");
  };

  const cardClass =
    "bg-white dark:bg-zinc-800 dark:border-zinc-700 p-6 w-[400px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col";

  const btnClass =
    "w-full mt-auto bg-zinc-950 dark:bg-yellow-500 dark:text-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none";

  const inputClass =
    "w-full p-3 my-3 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition";

  return (
    <>
      <Header />

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className={cardClass}>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3 text-center">Register User</h2>
          <p className="text-zinc-600 dark:text-zinc-300 text-center mb-4 text-sm">
            Create your account to start exploring properties
          </p>

          <form onSubmit={handleRegister}>
            <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold">Full Name</label>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
              required
            />

            <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold">Email Address</label>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              required
            />

            <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold">Password</label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
              required
            />

            <label className="flex items-center text-sm text-zinc-600 dark:text-zinc-300 my-3">
              <input type="checkbox" className="mr-2" required />
              I agree to the Terms & Conditions
            </label>

            <button type="submit" className={btnClass}>
              Register
            </button>
          </form>

          <p className="text-center text-sm text-zinc-600 dark:text-zinc-300 mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-yellow-500 font-semibold hover:underline">
              Login here
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Signup;
