import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { dark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass =
    "text-zinc-300 no-underline font-semibold hover:text-yellow-500 hover:-translate-y-0.5 transition-all duration-300 uppercase text-xs tracking-wider";

  return (
    <nav className="mt-4">
      {/* Desktop nav */}
      <div className="hidden md:flex justify-center flex-wrap gap-5 items-center">
        <Link className={linkClass} to="/">Home</Link>
        <Link className={linkClass} to="/dashboard">Dashboard</Link>
        <Link className={linkClass} to="/properties">Properties</Link>
        <Link className={linkClass} to="/agents">Agents</Link>
        <Link className={linkClass} to="/about">About</Link>
        <Link className={linkClass} to="/contact">Contact</Link>
        <Link className={linkClass} to="/cart">Cart</Link>
        <Link className={linkClass} to="/reviews">Reviews</Link>
        {user ? (
          <>
            <Link className={linkClass} to="/profile">Profile</Link>
            <button
              onClick={logout}
              className="text-red-400 font-semibold hover:text-red-300 transition-all duration-300 uppercase text-xs tracking-wider cursor-pointer bg-transparent border-none"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className={linkClass} to="/login">Login</Link>
            <Link className={linkClass} to="/signup">Register</Link>
          </>
        )}

        {/* Dark / Light Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="ml-2 px-3 py-1 rounded-full border border-yellow-500 text-yellow-500 text-xs font-bold uppercase tracking-wider hover:bg-yellow-500 hover:text-zinc-950 transition-all duration-300 cursor-pointer"
        >
          {dark ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* Mobile hamburger */}
      <div className="flex md:hidden justify-between items-center px-4 mt-2">
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="px-3 py-1 rounded-full border border-yellow-500 text-yellow-500 text-xs font-bold uppercase tracking-wider hover:bg-yellow-500 hover:text-zinc-950 transition-all duration-300 cursor-pointer"
        >
          {dark ? "☀" : "🌙"}
        </button>
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Open menu"
          className="text-zinc-300 text-2xl cursor-pointer bg-transparent border-none"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="flex md:hidden flex-col items-center gap-4 mt-4 pb-4">
          <Link className={linkClass} to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link className={linkClass} to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
          <Link className={linkClass} to="/properties" onClick={() => setMenuOpen(false)}>Properties</Link>
          <Link className={linkClass} to="/agents" onClick={() => setMenuOpen(false)}>Agents</Link>
          <Link className={linkClass} to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          <Link className={linkClass} to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link className={linkClass} to="/cart" onClick={() => setMenuOpen(false)}>Cart</Link>
          <Link className={linkClass} to="/reviews" onClick={() => setMenuOpen(false)}>Reviews</Link>
          {user ? (
            <>
              <Link className={linkClass} to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
              <button
                onClick={() => { logout(); setMenuOpen(false); }}
                className="text-red-400 font-semibold hover:text-red-300 transition-all duration-300 uppercase text-xs tracking-wider cursor-pointer bg-transparent border-none"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className={linkClass} to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link className={linkClass} to="/signup" onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
