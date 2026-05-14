import Navbar from "../Navbar/page";

const Header = () => {
  return (
    <header className="bg-zinc-950 text-white p-6 text-center shadow-lg border-b border-yellow-600/30">
      <h1 className="text-3xl font-bold tracking-widest text-yellow-500 uppercase drop-shadow-md">
        Dream Homes Real Estate
      </h1>
      <Navbar />
    </header>
  );
};

export default Header;
