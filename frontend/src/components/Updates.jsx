import img from "../assets/river.jpg";

function Updates() {
  return (
    <section
      id="updates"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gray-900 px-6 gap-8"
    >
      
      {/* IMAGE */}
      <img
        src={img}
        alt="Game Updates"
        className="w-full md:w-1/2 h-[300px] object-cover rounded-lg"
      />

      {/* TEXT */}
      <div className="text-white max-w-md text-center md:text-left">
        <h2 className="text-4xl font-bold mb-4">Updates</h2>
        <p>
          New missions, characters, and story paths are being added regularly.
        </p>
      </div>

    </section>
  );
}

export default Updates;