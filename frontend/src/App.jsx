import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Game from "./pages/Game";
import Story from "./pages/Story"; // 🔥 IMPORTANT ADD

function App() {
  return (
    <Router>
      <Routes>

        {/* MAIN ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<Game />} />
        <Route path="/story" element={<Story />} />

        {/* ❗ ALWAYS KEEP LAST */}
        <Route path="*" element={<Home />} />

      </Routes>
    </Router>
  );
}

export default App;