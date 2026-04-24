import { useEffect, useState } from "react";

function StoryUI({ story, started = true, onChoice, onRestart }) {
  const [reward, setReward] = useState(null);

  // ❌ अगर story नहीं है → कुछ मत दिखाओ
  if (!story) return null;

  // ❌ अगर game start नहीं हुआ → UI hide
  if (!started) return null;

  // 🎁 HANDLE CHOICE + REWARD
  const handleClick = (choice) => {
    if (!story) return;

    // reward set (fallback भी रखा है)
    if (choice === "yes") {
      setReward(story.yesReward || "🎁 You got a reward!");
    } else {
      setReward(story.noReward || "⚠️ Risky choice!");
    }

    // parent call
    onChoice?.(choice);
  };

  // ⏱ auto hide reward
  useEffect(() => {
    if (reward) {
      const t = setTimeout(() => {
        setReward(null);
      }, 3000);

      return () => clearTimeout(t);
    }
  }, [reward]);

  return (
    <div className="absolute bottom-10 w-full flex flex-col items-center gap-4 px-4">

      {/* 📖 STORY TEXT */}
      <div className="bg-black/80 p-4 rounded max-w-md text-center w-full">
        <p className="text-white text-lg">{story.text}</p>
      </div>

      {/* 🎁 REWARD POPUP */}
      {reward && (
        <div className="bg-yellow-400 text-black px-4 py-2 rounded font-semibold animate-pulse">
          {reward}
        </div>
      )}

      {/* 🔘 CHOICES */}
      {!story.end && (
        <div className="flex gap-4">
          <button
            onClick={() => handleClick("yes")}
            className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded text-black font-semibold"
          >
            Yes
          </button>

          <button
            onClick={() => handleClick("no")}
            className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded text-black font-semibold"
          >
            No
          </button>
        </div>
      )}

      {/* 🏁 END */}
      {story.end && (
        <div className="flex flex-col items-center gap-3">

          <p
            className={`text-xl font-bold ${
              story.end === "win" ? "text-green-400" : "text-red-400"
            }`}
          >
            {story.end === "win" ? "🎉 You Won!" : "💀 You Lost!"}
          </p>

          <button
            onClick={onRestart}
            className="bg-yellow-500 hover:bg-yellow-600 px-6 py-2 rounded text-black font-semibold"
          >
            Restart
          </button>

        </div>
      )}

    </div>
  );
}

export default StoryUI;