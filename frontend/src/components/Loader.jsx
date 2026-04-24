function Loader() {
  return (
    <div className="flex items-center justify-center h-full w-full text-white">
      <div className="flex flex-col items-center gap-2">

        {/* 🔄 SPINNER */}
        <div className="w-8 h-8 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>

        {/* TEXT */}
        <p className="animate-pulse text-sm">
          Loading...
        </p>

      </div>
    </div>
  );
}

export default Loader;