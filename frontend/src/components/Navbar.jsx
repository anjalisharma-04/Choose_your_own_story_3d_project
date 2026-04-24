import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [show, setShow] = useState(true);
  const lastScroll = useRef(0); // 🔥 FIX (no re-render)

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current > lastScroll.current && current > 50) {
        setShow(false); // hide
      } else {
        setShow(true); // show
      }

      lastScroll.current = current;
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      } bg-black/70 backdrop-blur`}
    >
      {/* LOGO */}
      <h1 className="text-white text-xl font-bold">
        Wolf Innovation
      </h1>

      {/* LINKS */}
      <div className="hidden md:flex gap-6 text-white items-center">
        <button onClick={() => scrollToSection("home")}>
          Home
        </button>

        <button onClick={() => scrollToSection("updates")}>
          Updates
        </button>

        <Link to="/game" className="hover:text-yellow-400">
          Game
        </Link>
      </div>

      {/* MOBILE ICON */}
      <div className="md:hidden text-white text-lg">
        ☰
      </div>

      {/* BUTTON */}
      <button className="hidden md:block bg-yellow-500 px-4 py-2 rounded text-black font-semibold hover:bg-yellow-400">
        Sign In
      </button>
    </nav>
  );
}

export default Navbar;