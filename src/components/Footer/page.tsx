import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-zinc-400 mt-16 border-t border-yellow-600/30">
      <div className="w-[90%] mx-auto py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-yellow-500 text-xl font-bold uppercase tracking-widest mb-4">
            Dream Homes
          </h2>
          <p className="text-sm leading-relaxed mb-4">
            Pakistan's most trusted digital real estate marketplace. Buy, sell,
            rent, and invest in verified properties with confidence.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 hover:bg-yellow-500 hover:text-zinc-950 transition-all duration-300 text-sm font-bold">f</a>
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 hover:bg-yellow-500 hover:text-zinc-950 transition-all duration-300 text-sm font-bold">in</a>
            <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 hover:bg-yellow-500 hover:text-zinc-950 transition-all duration-300 text-sm font-bold">tw</a>
            <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 hover:bg-yellow-500 hover:text-zinc-950 transition-all duration-300 text-sm font-bold">li</a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              { label: "Home", to: "/" },
              { label: "Properties", to: "/properties" },
              { label: "Agents", to: "/agents" },
              { label: "About Us", to: "/about" },
              { label: "Contact", to: "/contact" },
              { label: "Dashboard", to: "/dashboard" },
              { label: "Cart", to: "/cart" },
              { label: "Reviews", to: "/reviews" },
            ].map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="hover:text-yellow-500 transition-colors duration-300"
                >
                  → {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-4">
            Contact Info
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-yellow-500">📍</span>
              <span>DHA Phase 5, Lahore, Pakistan</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500">📞</span>
              <span>+92 300 1234567</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500">📧</span>
              <span>info@dreamhomes.com</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500">🕒</span>
              <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-800 py-5 text-center text-xs tracking-widest uppercase text-zinc-600">
        © 2026 Dream Homes Real Estate |{" "}
        <span className="text-yellow-500">Luxury Living</span>
      </div>
    </footer>
  );
};

export default Footer;
