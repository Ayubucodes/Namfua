import PageBanner from "../components/PageBanner";
import { Story, Focus } from "../components/Sections";
import { Values, Team } from "../components/Features";

export default function About() {
  return (
    <>
      <PageBanner
        eyebrow="About us"
        title="About Namfua"
        text="Development is our voice. Learn who we are, what we believe and how we work."
        image="/images/namfua/children-laughing.jpg"
        crumbs={[{ label: "About" }]}
      />
      <Story />
      <section className="section section-cream">
        <div className="container mv">
          <div className="mv-card"><span className="eyebrow">Our mission</span><p>To support our nation in the development of the education and healthcare sectors.</p></div>
          <div className="mv-card"><span className="eyebrow">Our vision</span><p>To empower women, youth and children in the education and health sectors.</p></div>
        </div>
      </section>
      <Focus />
      <Values />
      <Team />
    </>
  );
}
