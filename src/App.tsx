import Navbar from "./components/Navbar";
import FloatingNavbar from "./components/FloatingNavbar";
import Hero from "./components/Hero";
import { Story, Focus, Programs, Community, Partners, News, Join, Footer } from "./components/Sections";
import DonateModal from "./components/DonateModal";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  useReveal();
  return (
    <div id="top">
      <Navbar />
      <FloatingNavbar />
      <main>
        <Hero />
        <Story />
        <Focus />
        <Programs />
        <Community />
        <Partners />
        <News />
        <Join />
      </main>
      <Footer />
      <DonateModal />
    </div>
  );
}
