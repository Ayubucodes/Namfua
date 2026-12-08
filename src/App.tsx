import Navbar from "./components/Navbar";
import FloatingNavbar from "./components/FloatingNavbar";
import Hero from "./components/Hero";
import { Story, Focus, Programs, Community, Partners, News, Join, Footer } from "./components/Sections";
import DonateModal from "./components/DonateModal";
import { useReveal } from "./hooks/useReveal";
import { SiteContentProvider, useSiteContent } from "./hooks/useSiteContent";

function Page() {
  const { loaded } = useSiteContent();
  useReveal(loaded); // re-scan once API content has rendered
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

export default function App() {
  return (
    <SiteContentProvider>
      <Page />
    </SiteContentProvider>
  );
}
