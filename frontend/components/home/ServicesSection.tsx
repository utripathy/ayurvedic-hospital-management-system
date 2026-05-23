import Container from "../common/Container";

const services = [
  "Panchakarma",
  "Abhyanga Therapy",
  "Herbal Treatment",
  "Stress Management",
];

export default function ServicesSection() {
  return (
    <section className="py-20">
      <Container>
        <h2 className="text-4xl font-bold text-center text-green-800">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
          {services.map((service) => (
            <div
              key={service}
              className="bg-white p-6 rounded-2xl shadow"
            >
              <h3 className="text-xl font-semibold text-green-700">
                {service}
              </h3>

              <p className="mt-4 text-gray-600">
                Authentic Ayurvedic wellness treatments.
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}