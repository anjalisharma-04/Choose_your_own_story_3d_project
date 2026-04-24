import { useState } from "react";
import CharacterSelect from "./CharacterSelect";

function StartScreen({ onStart }) {
  const [name, setName] = useState("");
  const [character, setCharacter] = useState(null);

  // 🔥 BEFORE CHARACTER SELECT
  if (!character) {
    return (
      <div className="text-center mt-10 px-4">

        <h2 className="text-2xl font-bold mb-4">
          Enter Your Name
        </h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name..."
          className="p-2 text-black rounded mb-4 w-64"
        />

        {/* CHARACTER SELECT */}
        <CharacterSelect onSelect={setCharacter} />

      </div>
    );
  }

  // 🔥 AFTER SELECT
  return (
    <div className="text-center mt-10 px-4">

      <h2 className="text-xl mb-4">
        Welcome <span className="text-green-400">{name || "Player"}</span> 👋
      </h2>

      <button
        onClick={() => onStart({ name: name || "Player", character })}
        disabled={!character}
        className="bg-green-500 px-6 py-2 rounded text-black font-semibold hover:bg-green-400 transition"
      >
        Start Game
      </button>

      {/* 🔄 CHANGE CHARACTER */}
      <div className="mt-4">
        <button
          onClick={() => setCharacter(null)}
          className="text-sm text-gray-400 hover:text-white"
        >
          Change Character
        </button>
      </div>

    </div>
  );
}

export default StartScreen;