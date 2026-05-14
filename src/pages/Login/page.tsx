import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock login - in real app, validate credentials
    const mockUser = {
      name: "John Doe",
      email: email,
      phone: "+92 300 1234567",
      location: "Lahore, Pakistan",
      role: "Premium Member",
      avatar: "/images/a1.jfif",
      joinDate: "January 2024",
    };

    login(mockUser);
    alert("Login successful!");
    navigate("/profile");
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
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3 text-center">User Login</h2>
          <p className="text-zinc-600 dark:text-zinc-300 text-center mb-4 text-sm">
            Sign in to access your dashboard and manage properties
          </p>

          <form onSubmit={handleLogin}>
            <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold">Email Address</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              required
            />

            <label className="text-zinc-700 dark:text-zinc-300 text-sm font-semibold">Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
              required
            />

            <div className="flex justify-between items-center my-3">
              <label className="flex items-center text-sm text-zinc-600 dark:text-zinc-300">
                <input type="checkbox" className="mr-2" />
                Remember me
              </label>
              <a href="#" className="text-sm text-yellow-500 hover:underline">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className={btnClass}>
              Login
            </button>
          </form>

          <p className="text-center text-sm text-zinc-600 dark:text-zinc-300 mt-4">
            Don't have an account?{" "}
            <a href="/signup" className="text-yellow-500 font-semibold hover:underline">
              Register here
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Login;
