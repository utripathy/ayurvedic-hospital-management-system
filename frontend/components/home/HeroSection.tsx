import Container from "../common/Container";

export default function HeroSection() {
  return (
    <section className="bg-[#f5f1e8] py-20">
      <Container>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          <div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-green-900">
              Natural Healing Through Ayurveda
            </h1>

            <p className="mt-6 text-lg text-gray-700">
              Experience authentic Ayurvedic treatments for
              holistic wellness and healthy living.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="bg-green-700 text-white px-6 py-3 rounded-xl">
                Book Appointment
              </button>

              <button className="border border-green-700 px-6 py-3 rounded-xl">
                Explore Services
              </button>
            </div>
          </div>

          <div>
            <img
              src="/hero-ayurveda.jpg"
              alt="Ayurveda"
              className="rounded-3xl shadow-lg"
            />
          </div>

        </div>
      </Container>
    </section>
  );
}