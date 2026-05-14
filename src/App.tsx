import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home/page";
import Dashboard from "./pages/Dashboard/page";
import Login from "./pages/Login/page";
import Signup from "./pages/Signup/page";
import Contact from "./pages/Contact/page";
import About from "./pages/About/page";
import Properties from "./pages/Properties/page";
import Agents from "./pages/Agents/page";
import Cart from "./pages/Cart/page";
import Reviews from "./pages/Reviews/page";
import Profile from "./pages/Profile/page";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
