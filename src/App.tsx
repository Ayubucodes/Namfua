import { useEffect } from "react";
import Navbar from "./components/Navbar";
import FloatingNavbar from "./components/FloatingNavbar";
import Hero from "./components/Hero";
import { Story, Focus, Programs, Community, Partners, News, Join, Footer } from "./components/Sections";
import DonateModal from "./components/DonateModal";
import About from "./pages/About";
import { PostList, PostDetail } from "./pages/Posts";
import { ProgramList, ProgramDetailPage } from "./pages/Programs";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import { UpcomingEvent } from "./components/Features";
import WhatsAppButton from "./components/WhatsAppButton";
import FabMenu from "./components/FabMenu";
import { useReveal } from "./hooks/useReveal";
import { SiteContentProvider, useSiteContent } from "./hooks/useSiteContent";
import { usePath, useLinkInterceptor } from "./lib/router";

function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Focus />
      <Programs />
      <UpcomingEvent />
      <Community />
      <Partners />
      <News />
      <Join />
    </>
  );
}

function Route({ path }: { path: string }) {
  if (path === "/about") return <About />;
  if (path === "/gallery") return <Gallery />;
  if (path === "/contact") return <Contact />;
  if (path === "/stories") return <PostList kind="stories" />;
  if (path.startsWith("/stories/")) return <PostDetail kind="stories" slug={path.slice(9)} />;
  if (path === "/programs") return <ProgramList />;
  if (path.startsWith("/programs/")) return <ProgramDetailPage slug={path.slice(10)} />;
  if (path === "/news") return <PostList kind="news" />;
  if (path.startsWith("/news/")) return <PostDetail kind="news" slug={path.slice(6)} />;
  return <Home />;
}

function Page() {
  const { loaded } = useSiteContent();
  const path = usePath();
  useLinkInterceptor();
  useReveal(`${loaded}${path}`); // re-scan after API content or a page change

  useEffect(() => {
    const titles: Record<string, string> = { "/about": "About", "/stories": "Stories", "/news": "News", "/programs": "Our Work", "/gallery": "Gallery", "/contact": "Contact" };
    const t = titles[path] ?? (path.startsWith("/stories/") ? "Story" : path.startsWith("/news/") ? "News" : path.startsWith("/programs/") ? "Program" : "");
    document.title = t ? `${t} | Namfua` : "Namfua | Empowering women, youth and children";
  }, [path]);

  return (
    <div id="top">
      <Navbar />
      <FloatingNavbar />
      <main key={path}>
        <Route path={path} />
      </main>
      <Footer />
      <DonateModal />
      <WhatsAppButton />
      <FabMenu />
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
