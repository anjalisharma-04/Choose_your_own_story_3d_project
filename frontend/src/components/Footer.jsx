import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black text-gray-300 px-6 py-10 border-t border-gray-800">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* 🔥 Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            Wolf Innovation
          </h2>
          <p className="text-sm">
            Building next-gen interactive story games with immersive 3D
            experiences and AI-driven gameplay.
          </p>
        </div>

        {/* 📜 Links */}
        <div>
          <h3 className="text-lg text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">

            <li>
              <a href="#home" className="hover:text-yellow-400">
                Home
              </a>
            </li>

            <li>
              <Link to="/game" className="hover:text-yellow-400">
                Game
              </Link>
            </li>

            <li>
              <a href="#updates" className="hover:text-yellow-400">
                Updates
              </a>
            </li>

          </ul>
        </div>

        {/* 📧 Contact */}
        <div>
          <h3 className="text-lg text-white mb-3">Contact</h3>
          <p>Email: support@wolfinnovation.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

        {/* 🌐 Social */}
        <div>
          <h3 className="text-lg text-white mb-3">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <span className="hover:text-yellow-400 cursor-pointer">🌐</span>
            <span className="hover:text-yellow-400 cursor-pointer">🐦</span>
            <span className="hover:text-yellow-400 cursor-pointer">📸</span>
          </div>
        </div>

      </div>

      {/* 🔻 Bottom */}
      <div className="text-center text-sm text-gray-500 mt-10 border-t border-gray-800 pt-4">
        © {new Date().getFullYear()} Wolf Innovation. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;