import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import bg from "../assets/jungle.jpg";

function Hero() {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(false); // 🔥 default ON sound

  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = 0.5;
      audio.loop = true;

      // try to play
      audio.play().catch(() => {
        // browser block karega → first click pe play hoga
      });
    }
  }, []);

  // 🔊 first interaction fix
  useEffect(() => {
    const handleUserClick = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
      window.removeEventListener("click", handleUserClick);
    };

    window.addEventListener("click", handleUserClick);

    return () => window.removeEventListener("click", handleUserClick);
  }, []);

  // 🔘 toggle mute
  const toggleMusic = () => {
    if (!audioRef.current) return;

    const newMute = !muted;
    audioRef.current.muted = newMute;
    setMuted(newMute);

    // ensure continues playing
    if (!newMute) {
      audioRef.current.play().catch(() => {});
    }
  };

  return (
    <section
      className="min-h-screen flex items-center justify-center text-center bg-cover bg-center px-4 relative"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* 🎵 AUDIO */}
      <audio ref={audioRef} loop>
        <source src="/music/bg-music.mp3" type="audio/mpeg" />
      </audio>

      {/* 🔊 BUTTON */}
      <button
        onClick={toggleMusic}
        className="absolute top-20 right-6 z-50 bg-black/70 border border-yellow-500 text-white px-4 py-2 rounded-full text-lg shadow-lg hover:bg-yellow-500 hover:text-black transition"
      >
        {muted ? "🔇" : "🔊"}
      </button>

      {/* UI */}
      <div className="bg-black/70 p-6 md:p-10 rounded-lg max-w-xl backdrop-blur-sm">

        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-white">
          Mysterious Games
        </h1>

        <p className="text-gray-300 mb-6">
          A story-based adventure game where your choices shape everything.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/game">
            <button className="bg-yellow-500 px-6 py-3 rounded text-black font-semibold">
              Play Now
            </button>
          </Link>

          <button className="border border-yellow-500 px-6 py-3 rounded text-white hover:bg-yellow-500 hover:text-black">
            Get App
          </button>
        </div>

      </div>
    </section>
  );
}

export default Hero;