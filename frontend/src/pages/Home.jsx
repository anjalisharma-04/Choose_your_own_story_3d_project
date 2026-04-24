import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Updates from "../components/Updates";
import Explore from "../components/Explore";
import IntroSection from "../components/IntroSection"; 
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden scroll-smooth">

      {/* 🔝 NAVBAR */}
      <Navbar />

      {/* 🔥 MAIN CONTENT */}
      <main className="w-full">
        <Hero />
        <Updates />
        <Explore />
        <IntroSection />
      </main>

      {/* 🔻 FOOTER */}
      <Footer />

    </div>
  );
}

export default Home;