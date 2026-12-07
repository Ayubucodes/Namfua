/**
 * All page copy lives here so it is easy to edit.
 * Items marked SAMPLE are placeholders: replace them with real content.
 */

export const MOTTO = "Development is our voice";

export const focusAreas = [
  { n: "01", title: "Education & learning", text: "School fees, books, uniforms and mentors so girls and boys can stay in class and finish school." },
  { n: "02", title: "Health & wellbeing", text: "Mobile clinics, vaccination drives and nutrition support that reach villages far from a hospital." },
  { n: "03", title: "Women's economic empowerment", text: "Skills training, savings groups and small grants that help women start and grow businesses." },
  { n: "04", title: "Youth skills & leadership", text: "Digital skills, mentorship and peer-educator clubs that prepare young people to lead change." },
  { n: "05", title: "Child protection & rights", text: "Safe spaces, awareness and referral support that keep children safe, heard and protected." },
  { n: "06", title: "Advocacy & community voice", text: "Bringing community needs to local leaders, so development is shaped by the people it serves." },
];

export const howWeWork = [
  { title: "Listen", text: "We start with the community, not with assumptions." },
  { title: "Co-design", text: "Programs are shaped with women, youth and families." },
  { title: "Deliver", text: "Local teams and volunteers carry the work on the ground." },
  { title: "Learn", text: "We measure, report openly and improve every season." },
];

export type Program = {
  badge: "Now open" | "Coming soon";
  title: string;
  text: string;
  image?: string;
  href: string;
};

// SAMPLE programs: rename to your real programs.
export const programs: Program[] = [
  { badge: "Now open", title: "Girls' Education Support", text: "From school fees to mentors, a pathway that keeps girls learning from primary school to graduation.", image: "/images/pic1.jpg", href: "#join" },
  { badge: "Now open", title: "Community Health Outreach", text: "Mobile clinics, health talks and nutrition support bringing care closer to families.", href: "#join" },
  { badge: "Coming soon", title: "Women Skills & Savings Circles", text: "Practical training, savings groups and micro-grants that help women build ventures that last.", image: "/images/pic3.jpg", href: "#join" },
];

// SAMPLE testimonials: replace with real quotes (and photos) with permission.
export const testimonials = [
  { quote: "My daughter now goes to school every day with books and a uniform. For the first time we see her future clearly.", who: "Parent", where: "Mwanza", image: "/images/pic1.jpg" },
  { quote: "The savings circle gave me the confidence and the capital to open my tailoring shop. Today I employ two other women.", who: "Women's group member", where: "Arusha", image: "/images/pic3.jpg" },
  { quote: "Our mentor taught us digital skills and how to speak up. I now lead the peer club in my community.", who: "Youth participant", where: "Dar es Salaam", image: "/images/pic4.jpg" },
];

// Partner logos: add more entries here (put files in /public/images). Currently the two logos are repeated.
export const partners = [
  { name: "Partner", logo: "/images/Capture.PNG" },
  { name: "Partner", logo: "/images/pic5.png" },
  { name: "Partner", logo: "/images/Capture.PNG" },
  { name: "Partner", logo: "/images/pic5.png" },
  { name: "Partner", logo: "/images/Capture.PNG" },
  { name: "Partner", logo: "/images/pic5.png" },
];

// SAMPLE news items: replace with real stories.
export const news = [
  { tag: "Announcement", date: "2026", title: "Namfua is officially registered as an NGO", text: "After years of community work since 2020, we have reached a milestone that lets us serve more families.", image: "/images/pic2.jpg" },
  { tag: "Event", date: "2026", title: "Community health day reaches hundreds of families", text: "Screenings, health talks and nutrition guidance brought to villages that rarely see a clinic.", image: "/images/pic4.jpg" },
  { tag: "Story", date: "2026", title: "From savings circle to small business", text: "How a group of women turned small weekly savings into thriving businesses.", image: "/images/pic3.jpg" },
];

export const footerColumns = [
  { title: "Our work", links: [["Education", "#focus"], ["Health", "#focus"], ["Women's empowerment", "#focus"], ["Youth & children", "#focus"]] },
  { title: "Organisation", links: [["About Namfua", "#story"], ["How we work", "#focus"], ["Partners", "#partners"], ["News & stories", "#news"]] },
  { title: "Get involved", links: [["Donate", "#donate"], ["Volunteer", "#join"], ["Partner with us", "#join"], ["Subscribe", "#join"]] },
];

/**
 * Donation details. Replace the placeholder values below with the real ones.
 * QR code: overwrite /public/images/lipa-qr.png with your real Lipa QR image,
 * then set qrIsSample to false to remove the "Sample" label.
 */
export const donation = {
  lipaNumber: "000000",
  lipaName: "Namfua Organisation Tanzania",
  bankName: "Bank name",
  accountName: "Namfua Organisation Tanzania",
  accountNumber: "0000000000",
  qrImage: "/images/lipa-qr.png",
  qrIsSample: true,
};
