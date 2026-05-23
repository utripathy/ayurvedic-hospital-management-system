import Container from "../common/Container";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white py-12">
      <Container>
        <div className="grid md:grid-cols-3 gap-8">
          
          <div>
            <h2 className="text-2xl font-bold">
              Ayurvedic Tantran
            </h2>

            <p className="mt-4 text-gray-300">
              Holistic Ayurvedic healing solutions.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-2">
              <li>Home</li>
              <li>About</li>
              <li>Services</li>
              <li>Blogs</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              Contact
            </h3>

            <p className="mt-4">
              Pune, Maharashtra
            </p>

            <p className="mt-2">
              +91 9876543210
            </p>
          </div>

        </div>
      </Container>
    </footer>
  );
}