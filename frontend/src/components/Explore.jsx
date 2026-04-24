import char from "../assets/cave.jpg";

function Explore() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row-reverse items-center justify-center bg-black px-6 gap-8">

      {/* IMAGE */}
      <img
        src={char}
        alt="Explore Worlds"
        className="w-full md:w-1/2 h-[350px] object-cover rounded-lg"
      />

      {/* TEXT */}
      <div className="text-white max-w-md text-center md:text-left">
        <h2 className="text-4xl font-bold mb-4">
          Explore Worlds
        </h2>
        <p className="text-gray-300">
          Travel through forests, cities, and unknown lands with your chosen character.
        </p>
      </div>

    </section>
  );
}

export default Explore;