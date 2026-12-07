import Navbar from "./components/Navbar";
import FloatingNavbar from "./components/FloatingNavbar";
import Hero from "./components/Hero";

export default function App() {
  return (
    <>
      <Navbar />
      <FloatingNavbar />
      <main>
        <Hero />
        {/* Spacer so the page can scroll and the floating navbar can be seen.
            Replace with real sections later. */}
        <section id="next" className="placeholder-section">
          <p>More sections coming soon.</p>
        </section>
      </main>
    </>
  );
}
