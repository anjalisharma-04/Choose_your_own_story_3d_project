import bg from "../assets/lost.jpg";

function IntroSection() {
  return (
    <section
      className="min-h-screen flex items-center justify-center text-center bg-cover bg-center px-6"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="bg-black/70 p-6 rounded-lg text-white max-w-xl">

        <h2 className="text-4xl font-bold mb-4">
          Create Your Story
        </h2>

        <p>
          Every decision changes your journey. Choose wisely and shape your destiny.
        </p>

      </div>
    </section>
  );
}

export default IntroSection;