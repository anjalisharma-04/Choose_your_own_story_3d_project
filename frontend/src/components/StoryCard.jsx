function StoryCard({ data, onChoice }) {
  // 🔥 prevent crash
  if (!data) return null;

  return (
    <div className="bg-black/80 p-5 rounded text-center max-w-md">

      <p className="mb-4">{data.text}</p>

      {/* 🔥 SHOW BUTTONS ONLY IF YES/NO EXIST */}
      {data.yes && data.no && (
        <>
          <button
            onClick={() => onChoice("yes")}
            className="bg-green-500 px-4 py-2 m-2 rounded"
          >
            Yes
          </button>

          <button
            onClick={() => onChoice("no")}
            className="bg-red-500 px-4 py-2 m-2 rounded"
          >
            No
          </button>
        </>
      )}

    </div>
  );
}

export default StoryCard;