/**
 * Content for the newer sections (impact counters, event countdown, gallery, team, contact).
 * Everything marked SAMPLE is a placeholder: replace it with real figures, dates, photos and names.
 */

// SAMPLE figures: replace with Namfua's real numbers before launch.
export const impactStats = [
  { value: 1200, suffix: "+", label: "Community members reached", note: "Women, youth and children" },
  { value: 15, suffix: "", label: "Villages & communities", note: "Across Tanzania" },
  { value: 6, suffix: "", label: "Years of service", note: "Since 2020" },
  { value: 3, suffix: "", label: "Active programs", note: "Education, health, women" },
];

// SAMPLE event: change the date, title and place. The countdown on the home page uses this.
export const upcomingEvent = {
  eyebrow: "Save the date",
  title: "Namfua Community Day 2027",
  text: "A day of health screenings, mentorship, women's skills showcases and celebration with the families we serve. Register your interest or sponsor the day.",
  date: "2027-03-12T09:00:00+03:00",
  place: "Tanzania (venue to be announced)",
  tags: ["Health screenings", "Mentorship", "Women's showcase", "Guest speakers", "Networking", "Awards & recognition"],
};

export const bannerMessage = "Partnerships & sponsorship are now open";

export const values = [
  { tag: "Long-term", title: "Sustainable", text: "We build programs that families can carry on long after we leave." },
  { tag: "Inclusion", title: "Accessible", text: "Women, youth and children in remote villages are never an afterthought." },
  { tag: "Ecosystem", title: "Networked", text: "We work with schools, clinics, leaders and partners, not alone." },
  { tag: "Evidence", title: "Impact-driven", text: "We measure, report openly and improve every season." },
  { tag: "Discipline", title: "Focused", text: "A few things done well beat many things done thinly." },
  { tag: "Commitment", title: "Unwavering", text: "We keep showing up, in good seasons and hard ones." },
];

// SAMPLE team: replace the roles with real names, photos and bios.
export const team = [
  { name: "Renalda B Namfua", role: "Executive Director", image: "/images/member1.png" },
  { name: "Idris Njelu", role: "Education Programs Lead", image: "/images/member3.jpg" },
  { name: "Gilbert Kifunda", role: "Member", image: "/images/member2.jpg" },
];

export type GalleryItem = { src: string; caption: string; year: number };

// Gallery: add photos to /public/images/namfua and list them here with their year.
export const gallery: GalleryItem[] = [
  { src: "/images/namfua/group-1.jpg", caption: "Visit to Ahsante Community Tanzania (ACT) Orphanage Center", year: 2026 },
  { src: "/images/namfua/supplies.jpg", caption: "Supplies donated by Namfua", year: 2026 },
  { src: "/images/namfua/group-2.jpg", caption: "Namfua volunteers with the children and caregivers", year: 2026 },
  { src: "/images/namfua/group-3.jpg", caption: "Together on the donation day", year: 2026 },
  { src: "/images/namfua/group-4.jpg", caption: "Sharing food and essentials", year: 2026 },
  { src: "/images/namfua/group-5.jpg", caption: "Community visit", year: 2026 },
  { src: "/images/namfua/banner-team.jpg", caption: "Our mission and vision", year: 2026 },
  { src: "/images/namfua/act-center.jpg", caption: "Ahsante Community Tanzania (ACT) Orphanage Center", year: 2026 },
];
export const galleryYears = [...new Set(gallery.map((g) => g.year))];

export const contactInfo = {
  phone: "+255 768 507 970",
  phoneHref: "tel:+255768507970",
  whatsapp: "https://wa.me/255768507970",
  // SAMPLE: replace with Namfua's real inbox. The contact form opens the visitor's email app addressed here.
  email: "info@namfua.org",
  location: "Tanzania",
  hours: "Mon to Fri · 9:00 AM to 5:00 PM",
};

// SAMPLE links: replace with Namfua's real social pages.
export const socials = [
  { name: "Facebook", href: "https://facebook.com/namfua", path: "M14 9h3V5.5h-3C11.5 5.5 10 7 10 9.5V12H7.5v3.5H10V22h3.5v-6.5H16.3l.7-3.5h-3.5V9.8c0-.5.2-.8.5-.8z" },
  { name: "Instagram", href: "https://instagram.com/namfua", path: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm4 5.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5zM17 6.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" },
  { name: "LinkedIn", href: "https://linkedin.com/company/namfua", path: "M5 9h3.5v11H5zM6.7 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10.5 9h3.3v1.5c.6-1 1.8-1.8 3.5-1.8 3 0 3.7 2 3.7 4.6V20h-3.5v-5.9c0-1.4 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V20h-3.5z" },
  { name: "YouTube", href: "https://youtube.com/@namfua", path: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" },
];

export const sponsorTiers = ["Community Champion", "Program Partner", "Founding Partner", "In-kind support", "Not sure yet"];
