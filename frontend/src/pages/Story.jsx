import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Scene3D from "../components/Scene3D";

function Story() {
  const location = useLocation();
  const selectedChar = location.state?.character;

  const [story, setStory] = useState(null);
  const [step, setStep] = useState("start");
  const [showChoice, setShowChoice] = useState(false);

  const fetchStep = async (stepName) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/story/${stepName}`
      );
      const data = await res.json();
      setStory(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStep(step);
  }, [step]);

  return (
    <div className="min-h-screen bg-black text-white relative">

      {/* 🎮 3D GAME */}
      <Scene3D
        selectedChar={selectedChar}
        started={true}
        pause={showChoice}
        onReachPoint={() => setShowChoice(true)}
      />

      {/* 📖 STORY */}
      {showChoice && story && (
        <div className="absolute bottom-10 w-full flex flex-col items-center gap-4">

          <div className="bg-black/80 p-4 rounded max-w-md text-center">
            <p>{story.text}</p>
          </div>

          {story.yes && story.no && (
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setStep(story.yes);
                  setShowChoice(false);
                }}
                className="bg-green-500 px-6 py-2 rounded"
              >
                Yes
              </button>

              <button
                onClick={() => {
                  setStep(story.no);
                  setShowChoice(false);
                }}
                className="bg-red-500 px-6 py-2 rounded"
              >
                No
              </button>
            </div>
          )}

          {!story.yes && (
            <button
              onClick={() => (window.location.href = "/game")}
              className="bg-yellow-500 px-6 py-2 rounded"
            >
              Restart
            </button>
          )}

        </div>
      )}

    </div>
  );
}

export default Story;