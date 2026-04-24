import { useEffect, useState } from "react";
import Scene3D from "../components/Scene3D";
import CharacterSelect from "../components/CharacterSelect";
import StoryUI from "../components/StoryUI";

function Game() {
  const [selectedChar, setSelectedChar] = useState(null);
  const [started, setStarted] = useState(false);

  const [story, setStory] = useState(null);
  const [step, setStep] = useState("start");

  const [showChoice, setShowChoice] = useState(false);

  const [direction, setDirection] = useState(null);
  const [actionState, setActionState] = useState("run");

  /* 🔥 FETCH STORY */
  const fetchStep = async (stepName) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/story/${stepName}`
      );
      const data = await res.json();

      setStory(data);

      // ✅ FIX: सही win/lose detection
      if (data?.end === "win") {
        setActionState("win");
      } else if (data?.end === "lose") {
        setActionState("lose");
      } else {
        setActionState("run");
      }

    } catch (err) {
      console.error("Error:", err);
    }
  };

  useEffect(() => {
    if (started) {
      fetchStep(step);
    }
  }, [step, started]);

  /* 🔥 HANDLE CHOICE */
  const handleChoice = (choice) => {
    if (!story) return;

    const nextStep = story[choice];

    // ✅ FIX: direction must match Scene3D ("yes" / "no")
    if (choice === "yes") setDirection("yes");
    if (choice === "no") setDirection("no");

    setShowChoice(false);
    setStep(nextStep);
  };

  /* 🔄 RESTART */
  const handleRestart = () => {
    setSelectedChar(null);
    setStarted(false);
    setStep("start");
    setStory(null);
    setShowChoice(false);
    setDirection(null);
    setActionState("run");
  };

  return (
    <div className="min-h-screen bg-black text-white relative">

      {/* 🎮 SCENE */}
      <Scene3D
        selectedChar={selectedChar}
        started={started}
        pause={showChoice}
        direction={direction}
        actionState={actionState}
        onReachPoint={() => {
          // ✅ FIX: win/lose पर popup दुबारा ना आए
          if (started && !story?.end) {
            setShowChoice(true);
          }
        }}
      />

      {/* 🔰 TITLE */}
      {!selectedChar && (
        <div className="absolute bottom-80 w-full flex justify-center">
          <div className="bg-yellow-600 px-6 py-2 rounded-lg">
            <h1 className="text-black font-bold text-lg">
              Start Your Own Story
            </h1>
          </div>
        </div>
      )}

      {/* 👤 CHARACTER SELECT */}
      {!selectedChar && (
        <CharacterSelect onSelect={setSelectedChar} />
      )}

      {/* ▶️ START */}
      {selectedChar && !started && (
        <div className="absolute bottom-20 w-full flex justify-center gap-4">

          <button
            onClick={() => {
              setStarted(true);
              setShowChoice(false);
              setStep("start");
              setDirection(null);
              setActionState("run");
            }}
            className="bg-green-500 px-6 py-3 rounded text-black"
          >
            Start Game
          </button>

          <button
            onClick={() => {
              setSelectedChar(null);
              setStarted(false);
              setShowChoice(false);
            }}
            className="bg-yellow-500 px-6 py-3 rounded text-black"
          >
            Change Character
          </button>

        </div>
      )}

      {/* 📖 STORY */}
      {started && showChoice && story && (
        <StoryUI
          story={story}
          onChoice={handleChoice}
          onRestart={handleRestart}
        />
      )}

      {/* 💡 GUIDE */}
      {started && !showChoice && actionState === "run" && (
        <div className="absolute bottom-6 w-full text-center text-gray-400">
          Use Arrow Keys / WASD to move
        </div>
      )}

    </div>
  );
}

export default Game;