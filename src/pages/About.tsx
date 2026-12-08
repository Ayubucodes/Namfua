import PageBanner from "../components/PageBanner";
import { Story, Focus } from "../components/Sections";

export default function About() {
  return (
    <>
      <PageBanner
        eyebrow="About us"
        title="About Namfua"
        text="Development is our voice. Learn who we are, what we believe and how we work."
        image="/images/pic1.jpg"
        crumbs={[{ label: "About" }]}
      />
      <Story />
      <section className="section section-cream">
        <div className="container mv">
          <div className="mv-card"><span className="eyebrow">Our mission</span><p>To stand beside women, youth and children with education, health and opportunity, so they can lead their own development.</p></div>
          <div className="mv-card"><span className="eyebrow">Our vision</span><p>Resilient Tanzanian communities where every girl learns, every family is healthy and every voice is heard.</p></div>
        </div>
      </section>
      <Focus />
    </>
  );
}
