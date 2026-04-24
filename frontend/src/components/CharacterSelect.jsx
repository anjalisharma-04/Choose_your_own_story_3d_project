import { useState } from "react";
import characters from "../data/characters";

function CharacterSelect({ onSelect }) {
  const [selectedId, setSelectedId] = useState(null);

  const handleSelect = (char) => {
    setSelectedId(char.id);
    onSelect(char);
  };

  return (
    <div className="text-center mt-6 px-4">

      <h2 className="text-xl font-bold mb-4 text-white">
        Choose Character
      </h2>

      <div className="flex justify-center gap-4 flex-wrap">

        {characters.map((c) => (
          <button
            key={c.id}
            onClick={() => handleSelect(c)}
            className={`
              px-5 py-2 rounded transition transform duration-200
              ${
                selectedId === c.id
                  ? "bg-yellow-500 text-black scale-110 shadow-lg"
                  : "bg-gray-700 text-white hover:bg-gray-600 hover:scale-105"
              }
            `}
          >
            {c.name}
          </button>
        ))}

      </div>

      {/* 🎯 Selected Character Info */}
      {selectedId && (
        <div className="mt-4 text-green-400 font-semibold">
          Selected: {characters.find(c => c.id === selectedId)?.name}
        </div>
      )}

    </div>
  );
}

export default CharacterSelect;