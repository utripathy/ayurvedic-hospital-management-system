import Container from "../common/Container";

const doctors = [
  "Dr. Sharma",
  "Dr. Patel",
  "Dr. Rao",
];

export default function DoctorsSection() {
  return (
    <section className="bg-[#f9f7f2] py-20">
      <Container>
        <h2 className="text-4xl font-bold text-center text-green-800">
          Our Doctors
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {doctors.map((doctor) => (
            <div
              key={doctor}
              className="bg-white rounded-2xl shadow p-6"
            >
              <div className="w-24 h-24 bg-green-100 rounded-full mx-auto"></div>

              <h3 className="mt-6 text-center text-2xl font-semibold">
                {doctor}
              </h3>

              <p className="text-center text-gray-600 mt-2">
                Ayurvedic Specialist
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}