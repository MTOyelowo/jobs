import Nav from "../components/layouts/nav";
import Hero from "./components/hero";

export default function Home() {
  return (
    <div className="">
      {/* Nav - positioned over hero */}
      <Nav />
      <main className="">
        {/* Hero Section */}
        <section className="relative">
          <Hero />
        </section>

        {/* Test sections for scrolling */}
        <section id="features" className="min-h-screen bg-gray-100 p-8">
          <h2 className="text-3xl font-bold text-center">Features</h2>
          <p className="text-center mt-4">
            Scroll to see the navigation become sticky with white background
          </p>
        </section>

        <section id="how_it_works" className="min-h-screen bg-blue-50 p-8">
          <h2 className="text-3xl font-bold text-center">How it Works</h2>
        </section>

        <section id="pricing" className="min-h-screen bg-green-50 p-8">
          <h2 className="text-3xl font-bold text-center">Pricing</h2>
        </section>

        <section id="testimonials" className="min-h-screen bg-yellow-50 p-8">
          <h2 className="text-3xl font-bold text-center">Testimonials</h2>
        </section>

        {/* Other sections can be added here */}
      </main>

      {/* Footer */}
      <footer className=""></footer>
    </div>
  );
}
